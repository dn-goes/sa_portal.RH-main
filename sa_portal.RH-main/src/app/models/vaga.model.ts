// Arquivo responsável pela modelagem de dados para Vagas
export class Vaga {
  constructor(
    public id: number = 0,
    public nome: string = '',
    public foto: string = '',
    public descricao: string = '',
    public salario: number = 0
  ) {}

  // Converte instância para objeto genérico (usado no json-server)
  public toMap(): Record<string, any> {
    return {
      id: this.id,
      nome: this.nome,
      foto: this.foto,
      descricao: this.descricao,
      salario: this.salario
    };
  }

  // Cria uma instância de Vaga a partir de um objeto JSON
  static fromMap(map: any): Vaga {
    if (!map || typeof map !== 'object') {
      return new Vaga();
    }

    return new Vaga(
      Number(map.id) || 0,
      String(map.nome || ''),
      String(map.foto || ''),
      String(map.descricao || ''),
      Number(map.salario) || 0
    );
  }
}
