import { rest, graphql } from 'msw';
import { libros, usuarios, prestamos } from '../data/biblioteca';

export const handlers = [
  rest.get('*/api/libros', (req, res, ctx) => res(ctx.status(200), ctx.json(libros))),
  graphql.query('Prestamos', (req, res, ctx) => res(ctx.data({ prestamos, usuarios })))
];
