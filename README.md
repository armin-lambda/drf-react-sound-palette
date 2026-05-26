# Sound Palette

A music discovery application built with **Django REST Framework** and **React**.

## Prerequisites

- Python 3.8+
- Node.js 14+

## Setup

### 1. Backend (Django)

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### 2. Frontend (React)

```bash
cd frontend
npm install
npm start
```

## Usage

1. Access the Django admin panel at `http://localhost:8000/admin/` using your superuser credentials to manage content.
2. Access the React application at `http://localhost:3000`.

![Project Image](images_for_github/home.png)
![Project Image](images_for_github/artist_list.png)
![Project Image](images_for_github/artist_detail.png)
![Project Image](images_for_github/music_list.png)
![Project Image](images_for_github/music_detail.png)
