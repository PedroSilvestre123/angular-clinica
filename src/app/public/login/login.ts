import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Necessário para usar ngModel

@Component({
  // O seletor
  selector: 'app-login',
  standalone: true,
  // Template e Styles embutidos, ignorando templateUrl/styleUrls
  template: `
    <div class="p-6 bg-white shadow-2xl rounded-xl max-w-sm mx-auto mt-20 border border-gray-100 transform transition duration-500 hover:shadow-3xl">
      <h2 class="text-3xl font-extrabold text-indigo-700 mb-6 text-center">Acesso Médico</h2>
      <p class="text-xs text-gray-500 mb-6 text-center">Entre com suas credenciais para acessar o Painel.</p>

      <!-- O (ngSubmit) substitui o $(...).on('submit', ...) -->
      <form (ngSubmit)="login()" class="space-y-4">
        
        <!-- Campo Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input 
            id="email" 
            name="email" 
            type="email" 
            [(ngModel)]="emailInput" 
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out" 
            required
            placeholder="doutor@email.com"
          >
        </div>

        <!-- Campo Senha -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Senha</label>
          <input 
            id="password" 
            name="password" 
            type="password" 
            [(ngModel)]="passwordInput" 
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out" 
            required
            placeholder="1234"
          >
        </div>

     
        <!-- Botão de Login -->
        <button 
          type="submit" 
          class="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Entrar
        </button>
      </form>
    </div>
  `,
  imports: [FormsModule],
  styleUrls: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
// IMPORTANTE: O nome da classe deve ser 'Login' para corresponder ao que 'app.routes.ts' espera.
export class Login { 
  
  // Variáveis reativas (Signals) para os campos do formulário
  emailInput: WritableSignal<string> = signal('');
  passwordInput: WritableSignal<string> = signal('');
  
  // Signals para feedback ao usuário
  feedbackMessage: WritableSignal<string> = signal('');
  isSuccess: WritableSignal<boolean> = signal(false);

  // Simulação de login (Hardcoded)
  private readonly emailCorreto: string = "doutor@email.com";
  private readonly senhaCorreta: string = "1234";


  /**
   * Método que executa a lógica de login.
   */
  login(): void {
    const email = this.emailInput().trim();
    const password = this.passwordInput();

    if (email === this.emailCorreto && password === this.senhaCorreta) {
      this.isSuccess.set(true);
      this.feedbackMessage.set("Login bem-sucedido! Redirecionando...");
      console.log("Simulando redirecionamento para admin/painel.html...");
    } else {
      this.isSuccess.set(false);
      this.feedbackMessage.set("Email ou senha inválidos!");
    }
  }
}