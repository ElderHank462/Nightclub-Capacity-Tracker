from flask_restful import Resource

from flask_restful import request
from flask_restful import reqparse
import json
from .swen_344_db_utils import *

class Clubs(Resource):
    def get(self):
        result = exec_get_all('SELECT * FROM clubs;')
        print(f"\n\n\n GET called: {result} \n\n\n")
        return result