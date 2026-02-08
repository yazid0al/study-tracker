# Deploying Study Tracker on Ubuntu Home Server

This guide walks through deploying the Study Tracker Django app with Gunicorn and Nginx.

## Prerequisites

- Ubuntu server (20.04 or newer)
- Python 3.10+
- sudo access

## Step 1: Install System Dependencies

```bash
sudo apt update
sudo apt install python3-pip python3-venv nginx
```

## Step 2: Create Project Directory

```bash
sudo mkdir -p /var/www/study_tracker
sudo chown $USER:$USER /var/www/study_tracker
```

## Step 3: Copy Project Files

Copy the entire project to the server:
```bash
# From your development machine:
rsync -av --exclude='venv' --exclude='__pycache__' --exclude='*.pyc' \
  /mnt/driveStorage/py_projects/study_tracker/ user@server:/var/www/study_tracker/
```

Or if on the same machine:
```bash
cp -r /mnt/driveStorage/py_projects/study_tracker/* /var/www/study_tracker/
```

## Step 4: Set Up Virtual Environment

```bash
cd /var/www/study_tracker
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
pip install gunicorn
```

## Step 5: Configure Django

```bash
# Collect static files
python manage.py collectstatic --noinput

# Run migrations
python manage.py migrate

# Create superuser (if needed)
python manage.py createsuperuser
```

## Step 6: Set Up Gunicorn Service

```bash
# Create log directory
sudo mkdir -p /var/log/gunicorn
sudo chown www-data:www-data /var/log/gunicorn

# Install the systemd service
sudo cp deploy/study_tracker.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable study_tracker
sudo systemctl start study_tracker

# Check status
sudo systemctl status study_tracker
```

## Step 7: Configure Nginx

```bash
# Copy nginx config
sudo cp deploy/nginx.conf /etc/nginx/sites-available/study_tracker

# Enable the site
sudo ln -s /etc/nginx/sites-available/study_tracker /etc/nginx/sites-enabled/

# Remove default site (optional)
sudo rm /etc/nginx/sites-enabled/default

# Test and reload
sudo nginx -t
sudo systemctl reload nginx
```

## Step 8: Set Permissions

```bash
sudo chown -R www-data:www-data /var/www/study_tracker
sudo chmod -R 755 /var/www/study_tracker
```

## Step 9: Access Your App

Find your server's IP:
```bash
hostname -I
```

Access from any device on your network:
```
http://<server-ip>/
```

## Troubleshooting

### Check Gunicorn logs
```bash
sudo journalctl -u study_tracker -f
cat /var/log/gunicorn/study_tracker_error.log
```

### Check Nginx logs
```bash
sudo tail -f /var/log/nginx/error.log
```

### Restart services
```bash
sudo systemctl restart study_tracker
sudo systemctl restart nginx
```

## Updating the App

After making changes:
```bash
cd /var/www/study_tracker
source venv/bin/activate
git pull  # or copy new files
pip install -r requirements.txt
python manage.py collectstatic --noinput
python manage.py migrate
sudo systemctl restart study_tracker
```
