import RegistrationHeader from '../sections/registration-header/registration-header';
import RegistrationForm from '../sections/registration-form/registration-form';

const CadastroEncontrado = () => {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <RegistrationHeader to="/encontrados" />
      </div>
      <div>
        <RegistrationForm
          title="Cadastrar Pet Encontrado"
          subsection="Onde e quando foi encontrado"
          type="encontrado"
        />
      </div>
    </div>
  );
};

export default CadastroEncontrado;
