import './index.scss';

export default function Footer() {
  return (
    <footer className="rodape">
      <div className="rodape-container">
        <div className="logo-footer">
          <img src="/images/logoFREI.png" alt="logo FREI" />
          
        </div>
        <div className="contato">
          <h4>Contato</h4>
          <p>(11) 93202-4224</p>
          <p>Frei@com.br</p>
        </div>
        <div className="desenvolvido-por">
          <h4>Desenvolvido por</h4>
          <p>Nathan Almeida Souza</p>
        </div>
        <div className="turma">
          <h4>Turma</h4>
          <p>Informática A</p>
        </div>
          <div className="Periodo">
            <h4>Período</h4>
            <p>Manhã</p>
          </div>
      </div>
      <div className="rodape-footer">
        <p>2025 © Instituto Nossa Senhora de Fátima</p>
      </div>
    </footer>
  );
};


