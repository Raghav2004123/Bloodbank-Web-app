from flask import Flask,request,jsonify
from flask_mysqldb import MySQL
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
CORS(app)


app.config['MYSQL_HOST']='localhost'
app.config['MYSQL_USER']='root'
app.config['MYSQL_PASSWORD']='root'
app.config['MYSQL_DB']='blood_bank'

mysql=MySQL(app)



@app.route('/', methods=['POST'])
def insert():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    usn = data.get('usn')
    role = data.get('role')
    dob = data.get('dob')
    gender = data.get('gender')
    blood_group = data.get('bloodgroup')
    loc = data.get('location')
    cont = data.get('contact')

    # ✅ Hash the password before saving
    hashed_password = generate_password_hash(password, method='pbkdf2:sha256', salt_length=16)

    cur = mysql.connection.cursor()
    cur.execute("""
        INSERT INTO users 
        (name, email, password, usn, role, dob, gender, blood_group, location, contact) 
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
    """, (name, email, hashed_password, usn, role, dob, gender, blood_group, loc, cont))
    
    mysql.connection.commit()
    cur.close()

    return jsonify({"success": True, "message": "User registered successfully"})






@app.route('/login', methods=['POST'])
def login():
    data = request.json
    name = data.get('name')
    usn = data.get('usn')
    password = data.get('password')  # you'll need to send this in the request


    cur = mysql.connection.cursor()
    cur.execute('SELECT * FROM users WHERE name=%s AND usn=%s', (name, usn))
    user = cur.fetchone()
    columns = [desc[0] for desc in cur.description]
    cur.close()

    if user:
        user_dict = dict(zip(columns, user))

        # Check hashed password
        if check_password_hash(user_dict['password'], password):
            return jsonify({
                'message': 'login successful',
                'details': user_dict
            })
        else:
            return jsonify({'message': 'Incorrect password'})
    else:
        return jsonify({'message': 'Incorrect credentials'})




@app.route('/profile_update', methods=['POST'])
def profile_update():
    data = request.json
    email=data.get('email')
    role = data.get('role')
    dob = data.get('dob')
    gender= data.get('gender')
    blood_group = data.get('blood_group')
    location = data.get('location')
    contact = data.get('contact')
    usn = data.get('usn')

    cur = mysql.connection.cursor()
    cur.execute('update users set email = %s, role = %s, dob = %s,gender = %s,blood_group = %s,location = %s,contact = %s where usn = %s', (email,role,dob,gender,blood_group,location,contact,usn))
    print("Updating user:",email, usn, role, dob, gender, blood_group, location, contact)
    mysql.connection.commit()
    cur.close()
    return jsonify({"success": True,'message':'update successful'})

@app.route('/get_donor', methods=['POST'])
def get_donor():
    data = request.json
    blood_group = data.get('blood_group')

    cur = mysql.connection.cursor()
    cur.execute(
        "SELECT * FROM users WHERE role = 'donor' AND blood_group = %s",
        (blood_group,)
    )
    results = cur.fetchall()
    col = [desc[0] for desc in cur.description]

    # Convert each row tuple into a dict
    donors = [dict(zip(col, row)) for row in results]

    cur.close()
    return jsonify(donors)


@app.route('/get_donordetails', methods=['POST'])
def get_donordetails():
    data = request.json
    name = data.get('name')
    cur = mysql.connection.cursor()
    cur.execute("select * from users  where name = %s", (name,))
    results = cur.fetchall()
    mysql.connection.cursor()
    columns = [desc[0] for desc in cur.description]
    users =[dict(zip(columns, row)) for row in results]
    cur.close()
    return jsonify(users)


@app.route('/delete_profile', methods=['POST'])
def del_profile():
    data = request.json


    usn = data.get('usn')

    cur = mysql.connection.cursor()
    cur.execute("delete from users  where usn = %s", (usn,))
    mysql.connection.commit()
    cur.close()
    return jsonify({'message':'update successful'})

@app.route('/toggle_profile', methods=['POST'])
def get_toggle():
    data = request.json
    usn = data.get('usn')
    cur = mysql.connection.cursor()
    cur.execute("update users set role = NULL where usn = %s", (usn,))
    mysql.connection.commit()
    cur.close()
    return jsonify({'message':'update successful'})

@app.route('/set_donor', methods=['POST'])
def set_donor():
    data = request.json
    usn = data.get('usn')
    cur = mysql.connection.cursor()
    cur.execute("update users set role = 'donor' where usn = %s", (usn,))
    mysql.connection.commit()
    cur.close()
    return jsonify({'message':'update successful'})

if __name__=="__main__":
    app.run(debug=True)