from flask_restful import Resource

from flask_restful import request
from flask_restful import reqparse
import json
from .swen_344_db_utils import *

class Quotes(Resource):
    def get(self):
    # NOTE: No need to replicate code; use the util function!
        result = exec_get_all("""SELECT * FROM quotes ORDER by id ASC""")
        return result
    
    def post(self):
        parser = reqparse.RequestParser()
        parser.add_argument('quote')
        parser.add_argument('source')
        parser.add_argument('speaker')
        parser.add_argument('author')
        args = parser.parse_args()
        sql = "INSERT INTO quotes (quote, source, author, speaker) VALUES (%s,%s,%s,%s)"
        result = exec_commit(sql, (args['quote'], args['source'], args['author'], args['speaker']))
        return result

    def put(self):
        parser = reqparse.RequestParser()
        parser.add_argument('id')
        parser.add_argument('quote')
        parser.add_argument('source')
        parser.add_argument('speaker')
        parser.add_argument('author')
        args = parser.parse_args()
        sql = "UPDATE quotes SET quote=%s, source=%s, author=%s, speaker=%s WHERE id=%s"
        result = exec_commit(sql, (args['quote'], args['source'], args['author'], args['speaker'], args['id']))
        return result