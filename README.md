# Midnight Bloom – Sneha & Dhanush Invitation

A distinctive Flask-powered, mobile-first invitation with a midnight celestial palette, animated starfield, custom invitation reveal, event countdown and venue details.

## Run on Windows PowerShell

From this folder:

```powershell
python -m venv venv
.\venv\Scripts\python.exe -m pip install Flask
.\venv\Scripts\python.exe app.py
```

Then open http://127.0.0.1:5000

Using `python -m pip` avoids the separate `pip.exe` launcher. If Windows Application Control blocks package installation, use an approved Python environment or ask your device administrator; do not disable your organisation's security controls.

## Customize

Edit the `INVITATION` dictionary in `app.py`. Change names, event type, date, time, venue, address, map URL and invitation message.

The date used by the countdown is currently set in `static/js/main.js` as `2027-03-11T10:00:00`; update it when changing the event date.

## Project structure

- `app.py` – Flask application and invitation data
- `templates/index.html` – page structure
- `static/css/style.css` – theme, layout and animations
- `static/js/main.js` – starfield, reveal and countdown
- `requirements.txt` – Flask dependency

Google Fonts are loaded online. The invitation's artwork is CSS-generated, so no extra image files are required.


## Signature touch interaction

The opening screen now asks guests to press and hold the glowing moonstone. A progress ring fills while the constellation wakes up; releasing early resets the interaction. Holding for about 1.45 seconds triggers the starlight reveal and opens the invitation. This works with touch, mouse and keyboard.
