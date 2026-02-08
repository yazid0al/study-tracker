# Gunicorn configuration for study_tracker

# Bind to Unix socket in project directory
bind = "unix:/var/www/study_tracker/gunicorn.sock"

# Workers
workers = 3
worker_class = "sync"
timeout = 30

# Logging to stdout/stderr (captured by systemd)
accesslog = "-"
errorlog = "-"
loglevel = "info"

# Process naming
proc_name = "study_tracker"

