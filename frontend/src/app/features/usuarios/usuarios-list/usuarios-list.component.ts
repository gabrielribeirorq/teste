import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../../shared/services/usuario.service';
import { Usuario } from '../../../shared/models/usuario';

@Component({
  selector: 'app-usuarios-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="card">
      <div class="header">
        <div>
          <h2>Gerenciar usuários</h2>
          <p>Crie, edite e remova cadastros de forma simples.</p>
        </div>
        <button class="primary" (click)="abrirFormulario()">Novo usuário</button>
      </div>

      <div class="form-panel" *ngIf="mostrarFormulario">
        <h3>{{ usuarioSelecionado ? 'Editar usuário' : 'Novo usuário' }}</h3>
        <form (ngSubmit)="salvar()">
          <label>Nome
            <input [(ngModel)]="form.nome" name="nome" required />
          </label>
          <label>E-mail
            <input [(ngModel)]="form.email" name="email" required type="email" />
          </label>
          <label>Telefone
            <input [(ngModel)]="form.telefone" name="telefone" required />
          </label>
          <label>Idade
            <input [(ngModel)]="form.idade" name="idade" required type="number" min="1" />
          </label>
          <div class="actions">
            <button type="submit" class="primary">Salvar</button>
            <button type="button" class="secondary" (click)="cancelar()">Cancelar</button>
          </div>
        </form>
      </div>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Telefone</th>
            <th>Idade</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let usuario of usuarios">
            <td>{{ usuario.nome }}</td>
            <td>{{ usuario.email }}</td>
            <td>{{ usuario.telefone }}</td>
            <td>{{ usuario.idade }}</td>
            <td>
              <button class="secondary" (click)="editar(usuario)">Editar</button>
              <button class="danger" (click)="excluir(usuario)">Excluir</button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  `,
  styles: [
    '.card { background:white; border-radius:16px; padding:1.5rem; box-shadow:0 8px 24px rgba(15,23,42,0.08); }',
    '.header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; }',
    '.form-panel { background:#f8fafc; padding:1rem; border-radius:12px; margin-bottom:1rem; }',
    'form { display:grid; gap:0.75rem; }',
    'label { display:grid; gap:0.25rem; font-weight:600; }',
    'input { padding:0.7rem; border:1px solid #cbd5e1; border-radius:8px; }',
    '.actions { display:flex; gap:0.75rem; }',
    'button { border:none; border-radius:999px; padding:0.7rem 1rem; cursor:pointer; }',
    '.primary { background:#2563eb; color:white; }',
    '.secondary { background:#e2e8f0; color:#0f172a; }',
    '.danger { background:#ef4444; color:white; }',
    'table { width:100%; border-collapse:collapse; }',
    'th, td { padding:0.75rem; border-bottom:1px solid #e2e8f0; text-align:left; }'
  ]
})
export class UsuariosListComponent implements OnInit {
  private service = inject(UsuarioService);

  usuarios: Usuario[] = [];
  mostrarFormulario = false;
  usuarioSelecionado?: Usuario;
  form: Usuario = { nome: '', email: '', telefone: '', idade: 0 };

  ngOnInit(): void {
    this.carregarUsuarios();
  }

  carregarUsuarios(): void {
    this.service.listar().subscribe({
      next: (data) => this.usuarios = data,
      error: () => alert('Erro ao carregar usuários.')
    });
  }

  abrirFormulario(): void {
    this.mostrarFormulario = true;
    this.usuarioSelecionado = undefined;
    this.form = { nome: '', email: '', telefone: '', idade: 0 };
  }

  editar(usuario: Usuario): void {
    this.mostrarFormulario = true;
    this.usuarioSelecionado = usuario;
    this.form = { ...usuario };
  }

  salvar(): void {
    if (!this.form.nome || !this.form.email || !this.form.telefone || !this.form.idade) {
      alert('Preencha todos os campos corretamente.');
      return;
    }

    if (this.usuarioSelecionado?.id) {
      this.service.atualizar(this.usuarioSelecionado.id, this.form).subscribe({
        next: () => {
          this.carregarUsuarios();
          this.cancelar();
          alert('Usuário atualizado com sucesso.');
        },
        error: () => alert('Erro ao atualizar usuário.')
      });
    } else {
      this.service.criar(this.form).subscribe({
        next: () => {
          this.carregarUsuarios();
          this.cancelar();
          alert('Usuário criado com sucesso.');
        },
        error: () => alert('Erro ao criar usuário.')
      });
    }
  }

  cancelar(): void {
    this.mostrarFormulario = false;
    this.usuarioSelecionado = undefined;
    this.form = { nome: '', email: '', telefone: '', idade: 0 };
  }

  excluir(usuario: Usuario): void {
    const confirmado = window.confirm(`Deseja excluir ${usuario.nome}?`);
    if (!confirmado || !usuario.id) return;

    this.service.excluir(usuario.id).subscribe({
      next: () => {
        this.carregarUsuarios();
        alert('Usuário excluído com sucesso.');
      },
      error: () => alert('Erro ao excluir usuário.')
    });
  }
}
