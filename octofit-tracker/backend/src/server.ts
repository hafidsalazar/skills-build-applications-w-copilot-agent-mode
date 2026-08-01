import { app, port } from './app';

app.listen(port, '0.0.0.0', () => {
  console.log(`Backend listening on port ${port}`);
});
