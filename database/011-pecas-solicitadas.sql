CREATE TABLE pecas_solicitadas (
  id serial PRIMARY KEY,
  chamado_id integer NOT NULL REFERENCES chamados(id),
  nome text NOT NULL CHECK (length(trim(nome)) BETWEEN 1 AND 200),
  quantidade integer NOT NULL CHECK (quantidade BETWEEN 1 AND 1000000),
  solicitado_por text NOT NULL REFERENCES pessoas(matricula),
  solicitado_em timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX pecas_solicitadas_chamado ON pecas_solicitadas(chamado_id,id);
