# PythonAnywhere Deployment Guide for Study Tracker

## Step 1: Create PythonAnywhere Account
1. Go to [pythonanywhere.com](https://www.pythonanywhere.com)
2. Sign up for a free account (or paid for custom domain)
3. Your site will be at: `yourusername.pythonanywhere.com`

---

## Step 2: Upload Your Code

### Option A: Using Git (Recommended)
Open a **Bash console** on PythonAnywhere and run:
```bash
cd ~
git clone https://github.com/yourusername/study_tracker.git
```

### Option B: Manual Upload
1. Go to **Files** tab
2. Upload a zip of your project
3. Extract in Bash console: `unzip study_tracker.zip`

---

## Step 3: Create Virtual Environment
In the **Bash console**:
```bash
cd ~/study_tracker
python3.12 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

## Step 4: Configure Web App
1. Go to **Web** tab
2. Click **Add a new web app**
3. Select **Manual configuration**
4. Select **Python 3.12**

### Set Virtual Environment Path:
```
/home/yourusername/study_tracker/venv
```

### Set Source Code Path:
```
/home/yourusername/study_tracker
```

---

## Step 5: Configure WSGI File
Click the WSGI configuration file link and **replace ALL content** with:

```python
import os
import sys

# Add your project to the path
path = '/home/yourusername/study_tracker'
if path not in sys.path:
    sys.path.append(path)

# Set environment variables
os.environ['DJANGO_SETTINGS_MODULE'] = 'study_tracker.settings'
os.environ['SECRET_KEY'] = 'your-very-secure-random-key-here-change-this'
os.environ['DEBUG'] = 'False'
os.environ['ALLOWED_HOSTS'] = 'yourusername.pythonanywhere.com'

# Initialize Django
from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
```

**⚠️ IMPORTANT:** Replace `yourusername` with your actual PythonAnywhere username!

---

## Step 6: Configure Static Files
In the **Web** tab, add static files mapping:

| URL | Directory |
|-----|-----------|
| `/static/` | `/home/yourusername/study_tracker/staticfiles` |

---

## Step 7: Run Migrations
In **Bash console**:
```bash
cd ~/study_tracker
source venv/bin/activate
python manage.py migrate
python manage.py createsuperuser
python manage.py collectstatic --noinput
```

---

## Step 8: Reload and Test
1. Click **Reload** button on Web tab
2. Visit `https://yourusername.pythonanywhere.com`

---

## Troubleshooting

### Check Error Log
On the Web tab, click **Error log** to see any issues.

### Common Issues:
- **500 Error**: Check WSGI file for typos, check DEBUG=True temporarily
- **Static files not loading**: Verify static files mapping path
- **Module not found**: Check virtual environment path is correct
