from flask_restful import Resource

from flask_restful import request
from flask_restful import reqparse
import json
from .swen_344_db_utils import *

class Clubs(Resource):
    def get(self):
        result = exec_get_all('SELECT * FROM clubs ORDER BY id ASC;')
        return result
    
    def post(self):
        parser = reqparse.RequestParser()
        parser.add_argument('clubName')
        parser.add_argument('location')
        parser.add_argument('genre')
        parser.add_argument('redThreshold')
        parser.add_argument('yellowThreshold')
        args = parser.parse_args()

        sql = """INSERT INTO clubs (club_name, location, genre, red_threshold, yellow_threshold)
                VALUES(%s, %s, %s, %s, %s)"""
        result = exec_commit(sql, (args['clubName'], args['location'], args['genre'], args['redThreshold'], args['yellowThreshold']))
        return result
    
    def put(self):
        parser = reqparse.RequestParser()
        parser.add_argument('clubName')
        parser.add_argument('location')
        parser.add_argument('genre')
        parser.add_argument('redThreshold')
        parser.add_argument('yellowThreshold')
        parser.add_argument('id')
        args = parser.parse_args()

        sql = """UPDATE clubs
                    SET club_name = %s, location = %s, genre = %s, red_threshold = %s, yellow_threshold = %s
                    WHERE id = %s;
                    """
        result = exec_commit(sql, (args['clubName'], args['location'], args['genre'], args['redThreshold'], args['yellowThreshold'], args['id']))
        return result
    
    def delete(self):
        parser = reqparse.RequestParser()
        parser.add_argument('id')
        args = parser.parse_args()

        sql = 'DELETE FROM clubs WHERE id = %s'
        result = exec_commit(sql, args['id'])
        return {"message": "Deleted"}, 200