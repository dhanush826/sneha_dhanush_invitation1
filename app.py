from flask import Flask, render_template

app = Flask(__name__)

# Edit these details to create another invitation.
INVITATION = {
    "partner_one": "Sneha",
    "partner_two": "Dhanush",
    "event_type": "Engagement Ceremony",
    "date_iso": "2027-03-11T10:00:00",
    "date_display": "11 March 2027",
    "day": "Thursday",
    "time": "10:00 AM – 2:00 PM",
    "venue": "SLM Party Hall",
    "address": "SLM Party Hall, Bengaluru",
    "map_url": "https://www.google.com/maps/search/?api=1&query=SLM+Party+Hall+Bengaluru",
    "message": "Two families, two hearts, one beautiful beginning. We would be delighted to have you with us as we celebrate our engagement."
}

@app.route("/")
def home():
    return render_template("index.html", invite=INVITATION)

if __name__ == "__main__":
    app.run(debug=True)
