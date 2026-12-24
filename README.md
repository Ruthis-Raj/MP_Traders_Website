<<<<<<< HEAD
# M.P Coconut Business (React + Django)

## Backend (terminal 1)
    cd backend
    python -m venv venv
    venv\Scripts\activate          # Linux/Mac: source venv/bin/activate
    pip install -r requirements.txt
    python manage.py makemigrations shop
    python manage.py migrate
    python manage.py createsuperuser
    python manage.py runserver

## Frontend (terminal 2)
    cd frontend
    npm install
    npm run dev

Site: http://localhost:5173  |  Orders: http://127.0.0.1:8000/admin

Before going live: set SECRET_KEY, DEBUG=0 and ALLOWED_HOSTS.
=======
# MP_Traders_Website
>>>>>>> c0544bbd07977c596930c2fb7200e2ec727f0346
