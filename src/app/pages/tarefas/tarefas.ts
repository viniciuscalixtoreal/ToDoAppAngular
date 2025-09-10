import { Component, OnInit } from '@angular/core';
import { Tarefa } from '../../models/tarefa';
import { TarefaService } from '../../services/tarefa';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarefas',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatInputModule, MatCheckboxModule, RouterModule, MatListModule, DatePipe, CommonModule],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.css'
})
export class Tarefas implements OnInit {

  tarefas: Tarefa[] = [];
  tarefa: Tarefa = this.getNovaTarefa();

  constructor(private tarefaService : TarefaService) { }

  ngOnInit(): void {
    this.carregarTarefas();
  }

  getNovaTarefa(): Tarefa {
    return {
      id: 0,
      titulo: '',
      descricao: '',
      dataCriacao: '',
      concluida: false
    };
  }

  carregarTarefas() {
    this.tarefaService.Listar().subscribe(data => {
      this.tarefas = data;
    });
  }

  salvar() {
    if (this.tarefa.id === 0) {
      this.tarefa.dataCriacao = new Date().toISOString();
      this.tarefaService.Criar(this.tarefa).subscribe(() => {
        this.tarefa = this.getNovaTarefa();
        this.carregarTarefas();
      });
    } else {
      this.tarefaService.Atualizar(this.tarefa).subscribe(() => {
        this.tarefa = this.getNovaTarefa();
        this.carregarTarefas();
      });
    }
  }
  
  editar(tarefa: Tarefa) {
    this.tarefa = { ...tarefa };
  }

  deletar(id: number) {
    if (confirm('Tem certeza que deseja excluir?')) {
      this.tarefaService.Excluir(id).subscribe(() => {
        this.carregarTarefas();
      });
    }
  }
}
