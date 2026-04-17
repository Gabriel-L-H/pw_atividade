import React from 'react';
import { Avatar } from 'primereact/avatar';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';

export default function Sobre() {
  const footer = (
    <div className="flex flex-column align-items-center">
      <span className="mt-3">Desenvolvido por Gabriel de Jesus, Gabriel Leme, Clara Landucci, Murilo Lima e Rafael Tosti .</span>
    </div>
  );

  return (
    <div className="sobre flex justify-content-center align-items-center">
      <Card
        title="Porto Ajuda: Desenvolvimento de site para divulgação de ONGs"
        footer={footer}
      >
        <section>
          <h2>Visao Geral</h2>
          <p>
            A aplicacao  <strong>Porto Ajuda </strong> foi criada para divulgar ONGs locais e ajudar a 
            trazer maior visibilidade para iniciativas sociais
          </p>
        </section>

        <section>
          <h2>Tecnologias Utilizadas</h2>
          <ul>
            <li>PostgreeSQL</li>
            <li>JAVA</li>
            <li>HTML, CSS e Java Script</li>
            <li>Spring Boot</li>
          </ul>
        </section>

        <section>
          <h2>Funcionalidades Principais</h2>
          <ul>
            <li>Filtragem de ONGs</li>
            <li>Postagem e edicao de iniciativas</li>
            <li>Busca global nas ONGs</li>
            <li>Paginacao para grandes volumes de dados</li>
          </ul>
        </section>
      </Card>
    </div>
  );
}
