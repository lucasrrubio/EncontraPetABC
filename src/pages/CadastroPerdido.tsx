import RegistrationHeader from '../sections/registration-header/registration-header';
import RegistrationForm from '../sections/registration-form/registration-form';

const CadastroPerdido = () => {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <RegistrationHeader to="/perdidos" />
      </div>
      <div>
        <RegistrationForm
          title="Cadastrar Pet Perdido"
          subsection="Último local e horário em que foi visto"
          type="perdido"
        />
      </div>
    </div>
  );
};

export default CadastroPerdido;