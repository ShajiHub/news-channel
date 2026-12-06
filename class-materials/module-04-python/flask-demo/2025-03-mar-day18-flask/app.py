from flask import Flask, render_template
#import flask class from flask module

app = Flask(__name__)
#creates the instance of the flask application

@app.route("/") # route decorator / - homepage
# def hello_world():
#     return "<p>Hello, World!</p>"

def home():
    return render_template("index.html")