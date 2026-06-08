import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-listar-pensamento',
  templateUrl: './listar-pensamento.component.html',
  styleUrls: ['./listar-pensamento.component.css'],
})
export class ListarPensamentoComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  listaPensamentos = [
    {
      conteudo: 'Minha propriedade e decorada com @Input()',
      autoria: 'Filho',
      modelo: 'modelo2',
    },
    {
      conteudo: 'Passo informações para o componente filho',
      autoria: 'Pai',
      modelo: 'modelo3',
    },
  ];
}
