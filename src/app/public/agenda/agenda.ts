import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Necessário para usar ngModel
import { RouterModule } from '@angular/router';
export class Agenda {

}

@Component({
  selector: 'app-agenda',
  // Usamos template e styles inline para o arquivo standalone
  template: `
    <div class="p-6 bg-white shadow-xl rounded-xl max-w-lg mx-auto mt-10 border border-gray-200">
      <h2 class="text-3xl font-extrabold text-blue-700 mb-6 text-center">Agendamento Online</h2>
      <p class="text-sm text-gray-500 mb-6 text-center">Preencha o formulário e entraremos em contato.</p>

      <form (ngSubmit)="agendar()" class="space-y-4">
        
        <!-- Campo Nome -->
        <div>
          <label for="nomeAgendamento" class="block text-sm font-medium text-gray-700 mb-1">Seu Nome Completo *</label>
          <input 
            id="nomeAgendamento" 
            name="nomeAgendamento" 
            [(ngModel)]="nomeAgendamento" 
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out" 
            type="text" 
            required
            placeholder="Seu nome"
          >
        </div>
        
        <!-- Campo Telefone/Email (Exemplo de Campo Adicional) -->
        <div>
          <label for="contato" class="block text-sm font-medium text-gray-700 mb-1">Telefone ou Email</label>
          <input 
            id="contato" 
            name="contato" 
            [(ngModel)]="contatoAgendamento" 
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out" 
            type="text" 
            placeholder="Para entrarmos em contato"
          >
        </div>

     
        <button 
          type="submit" 
          class="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out transform hover:scale-[1.01] active:scale-[0.99]"
        >
          Solicitar Agendamento
        </button>
      </form>
    </div>
  `,
  // Não precisamos de styleUrl, o Tailwind está no template
  // O componente precisa de FormsModule para usar [(ngModel)]
  imports: [FormsModule, RouterModule],
  styleUrls: [], // Estilos Tailwind são usados diretamente no template
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App { // Renomeado para App para fins de demonstração standalone
  
  // Variáveis reativas (Signals) para o formulário
  nomeAgendamento: WritableSignal<string> = signal('');
  contatoAgendamento: WritableSignal<string> = signal('');
  
  // Signals para feedback ao usuário (substitui o 'alert')
  feedbackMessage: WritableSignal<string> = signal('');
  isSuccess: WritableSignal<boolean> = signal(false);

  /**
   * Método que é chamado ao submeter o formulário (ngSubmit).
   * Esta é a substituição do bloco de código jQuery/TS selecionado.
   */
  agendar(): void {
    // 1. Obtemos o valor do nome
    const nome = this.nomeAgendamento();

    // 2. Lógica de Validação
    if (nome.trim() !== "") {
      // Sucesso
      this.isSuccess.set(true);
      this.feedbackMessage.set("Agendamento enviado com sucesso! Entraremos em contato para confirmar.");
      
      // 3. Reset do Formulário (Substituindo .reset() do jQuery/DOM)
      this.nomeAgendamento.set('');
      this.contatoAgendamento.set('');
      
    } else {
      // Erro
      this.isSuccess.set(false);
      this.feedbackMessage.set("Por favor, preencha pelo menos o seu nome!");
    }
  }
}