export const API_URL = 'http://localhost:5000'

export function FORM_POST(body: Object) {
  return {
    url: API_URL + '/animais',
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    },
  };
};

export function REGISTER_GET(id: string) {
  return {
    url: API_URL + `/animais/cpf/${id}`,
    options: {
      method: 'GET',
    },
  };
};

export function REGISTER_DELETE(id: string) {
  return {
    url: API_URL + `/animais/cpf/${id}`,
    options: {
      method: 'DELETE',
    },
  };
}