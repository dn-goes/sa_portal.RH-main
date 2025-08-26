// Arquivo responsável pela modelagem de dados para Curriculos
export class Curriculo {
  constructor(
    public id: number = 0,
    public nome: string = '',
    public idade: number = 0,
    public telefone: string = '',
    public email: string = '',
    public descricao: string = ''
  ) {}

  // Converte instância para objeto genérico (usado no json-server)
  public toMap(): Record<string, any> {
    return {
      id: this.id,
      nome: this.nome,
      idade: this.idade,
      telefone: this.telefone,
      email: this.email,
      descricao: this.descricao
    };
  }

  // Cria uma instância de Curriculo a partir de um objeto JSON
  static fromMap(map: any): Curriculo {
    if (!map || typeof map !== 'object') {
      return new Curriculo();
    }

    return new Curriculo(
      Number(map.id) || 0,
      String(map.nome || ''),
      Number(map.idade) || 0,
      String(map.telefone || ''),
      String(map.email || ''),
      String(map.descricao || '')
    );
  }
}
