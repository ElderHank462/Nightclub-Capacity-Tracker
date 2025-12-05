from flask_restful import Resource

from flask_restful import request
from flask_restful import reqparse
import json
from .swen_344_db_utils import *

class Clubs(Resource):
    def get(self):
        result = exec_get_all('SELECT * FROM clubs;')
        return result
    
    def delete(self):
        parser = reqparse.RequestParser()
        parser.add_argument('id')
        args = parser.parse_args()

        sql = 'DELETE FROM clubs WHERE id = %s'
        result = exec_commit(sql, args['id'])
        return result