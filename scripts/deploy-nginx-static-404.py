import os
from pathlib import Path
import re
import shutil
import subprocess
from tempfile import NamedTemporaryFile


config = Path("/etc/nginx/sites-available/hubei-viking-agm").resolve(strict=True)
legacy = re.compile(r"(?m)^    location /\s*\{\s*try_files \$uri \$uri/ /404\.html;\s*\}")
routing = """    error_page 404 /404.html;

    location = /404.html {
        internal;
    }

    location = /_not-found {
        return 404;
    }

    location ^~ /_not-found/ {
        return 404;
    }

    location / {
        try_files $uri $uri/ =404;
    }"""

original = config.read_text()
if routing in original:
    print("Static-site 404 routing is already installed.")
    raise SystemExit(0)

matches = list(legacy.finditer(original))
if len(matches) != 1:
    raise SystemExit("Expected one legacy vikingagm.com static route. Nginx configuration was not changed.")

updated = legacy.sub(routing, original, count=1)
backup = config.with_name(f"{config.name}.before-static-404")
shutil.copy2(config, backup)

with NamedTemporaryFile(mode="w", dir=config.parent, delete=False) as candidate:
    candidate.write(updated)
    staged = Path(candidate.name)
shutil.copystat(config, staged)
os.replace(staged, config)

try:
    subprocess.run(["nginx", "-t"], check=True)
    subprocess.run(["systemctl", "reload", "nginx"], check=True)
except subprocess.CalledProcessError:
    os.replace(backup, config)
    subprocess.run(["systemctl", "reload", "nginx"], check=False)
    raise

print("Installed static-site 404 routing.")
