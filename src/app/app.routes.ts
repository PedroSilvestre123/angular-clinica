import { Routes } from '@angular/router';
import { Home } from './public/home/home'; // Sem o .js
import { Login } from './public/login/login';
// Assumindo que você já criou esses arquivos ou vai criar:
import { Consultas } from './private/consultas/consultas';
import { Especialidade } from './private/especialidade/especialidade';
import { Pacientes } from './private/pacientes/pacientes';
import { Painel } from './private/painel/painel';
import { Sobre } from './public/sobre/sobre';
import { Agenda } from './public/agenda/agenda';
import { Cadastro } from './public/cadastro/cadastro';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    {path: 'cadastro', component: Cadastro},
    { path: 'agenda', component: Agenda },
    { path: 'home', component: Home },
    { path: 'login', component: Login },
    { path: 'consulta', component: Consultas },
    { path: 'especialidade', component: Especialidade },
    { path: 'paciente', component: Pacientes },
    { path: 'painel', component: Painel },
    { path: 'sobre', component: Sobre },
];