import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Necessário para usar [(ngModel)]
import { RouterLink } from '@angular/router';

export class Cadastro {

}
@Component({
  
  standalone: true,
  // Mantendo o seletor que você indicou
  selector: 'app-cadastro',
  // Usamos template e styles inline para o componente standalone
  template: `
    <div class="p-6 bg-white shadow-xl rounded-xl max-w-lg mx-auto mt-10 border border-gray-200">
      <h2 class="text-3xl font-extrabold text-teal-600 mb-6 text-center">Crie sua Conta</h2>
      <p class="text-sm text-gray-500 mb-6 text-center">Preencha seus dados para começar.</p>

      <!-- O (ngSubmit) substitui o $('#cadastroForm').on('submit', ...) -->
      <form (ngSubmit)="cadastrar()" class="space-y-4">
        
        <!-- Campo Nome Completo -->
        <div>
          <label for="nomeCompleto" class="block text-sm font-medium text-gray-700 mb-1">Nome Completo *</label>
          <input 
            id="nomeCompleto" 
            name="nomeCompleto" 
            [(ngModel)]="nomeCompleto" 
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150 ease-in-out" 
            type="text" 
            required
            placeholder="Seu nome"
          >
        </div>
        
        <!-- Campo Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input 
            id="email" 
            name="email" 
            [(ngModel)]="email" 
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150 ease-in-out" 
            type="email" 
            required
            placeholder="seu.email@exemplo.com"
          >
        </div>

        <!-- Campo Senha -->
        <div>
          <label for="senha" class="block text-sm font-medium text-gray-700 mb-1">Senha *</label>
          <input 
            id="senha" 
            name="senha" 
            [(ngModel)]="senha" 
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150 ease-in-out" 
            type="password" 
            required
            placeholder="Mínimo 6 caracteres"
          >
        </div>

   
        
        <!-- Botão de Cadastro -->
        <button 
          type="submit" 
          class="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition duration-150 ease-in-out transform hover:scale-[1.01] active:scale-[0.99]"
        >
          Cadastrar e Entrar
        </button>
      </form>
    </div>
  `,
  // Imports de módulos necessários
  imports: [FormsModule],
  styleUrls: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App { // Renomeado para App para fins de demonstração standalone
  
  // Variáveis reativas (Signals) para os campos do formulário
  nomeCompleto: WritableSignal<string> = signal('');
  email: WritableSignal<string> = signal('');
  senha: WritableSignal<string> = signal('');
  
  // Signals para feedback ao usuário
  feedbackMessage: WritableSignal<string> = signal('');
  isSuccess: WritableSignal<boolean> = signal(false);

  /**
   * Método que executa a lógica de cadastro.
   * Ele substitui a função de callback dentro do .on('submit', ...) do jQuery.
   */
  cadastrar(): void {
    
    // Obtemos os valores atuais dos signals
    const nome = this.nomeCompleto().trim();
    const email = this.email().trim();
    const senha = this.senha(); // Senhas não são trimadas em validação real

    // Lógica de Validação (Substituindo o if (campo !== ""))
    if (nome !== "" && email !== "" && senha !== "") {
      // Sucesso
      this.isSuccess.set(true);
      this.feedbackMessage.set("Cadastro realizado com sucesso! Você será redirecionado para a página de login.");
      
      // Simulação de Redirecionamento (mantendo o que estava no seu código original, mas usando console)
      console.log("Simulando redirecionamento para login.html...");
      
      // 3. Reset do Formulário (Substituindo [0].reset())
      this.nomeCompleto.set('');
      this.email.set('');
      this.senha.set('');
      
      // Em um cenário real, você faria aqui:
      // 1. Chamada a um Service para API de Cadastro
      // 2. Redirecionamento (ex: router.navigate(['/login']))

    } else {
      // Erro
      this.isSuccess.set(false);
      this.feedbackMessage.set("Por favor, preencha todos os campos!");
    }
  }
}