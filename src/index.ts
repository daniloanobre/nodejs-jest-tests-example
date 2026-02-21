import express, { Request, Response } from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

interface User {
  id: number;
  name: string;
  email: string;
}

interface CreateUserBody {
  name?: string;
  email?: string;
}

app.use(express.json());

// Endpoint GET de exemplo
app.get('/api/users', (_req: Request, res: Response) => {
  const users: User[] = [
    { id: 1, name: 'Joao Silva', email: 'joao@example.com' },
    { id: 2, name: 'Maria Santos', email: 'maria@example.com' },
    { id: 3, name: 'Pedro Costa', email: 'pedro@example.com' }
  ];

  res.status(200).json({
    success: true,
    data: users,
    count: users.length
  });
});

// Endpoint POST de exemplo
app.post('/api/users', (req: Request<object, object, CreateUserBody>, res: Response) => {
  const { name, email } = req.body;

  if (!name || !email) {
    res.status(400).json({
      success: false,
      message: 'Nome e email sao obrigatorios'
    });
    return;
  }

  const newUser: User = {
    id: Date.now(),
    name,
    email
  };

  res.status(201).json({
    success: true,
    message: 'Usuario criado com sucesso',
    data: newUser
  });
});

// Rota de health check
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Inicia o servidor apenas se nao estiver em ambiente de teste
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`http://localhost:${PORT}`);
  });
}

export default app;
