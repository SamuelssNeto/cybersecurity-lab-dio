# Cybersecurity Lab — DIO

> **Scope & Ethics Notice:** Todos os testes, simulações e análises documentados neste repositório foram executados exclusivamente em um ambiente virtualizado, isolado (*isolated lab* / *host-only* / *internal network*) e autorizado, com fins educacionais e de prática em *security auditing*.

Documentação prática desenvolvida para o desafio **Simulando um Ataque de Brute Force de Senhas com Medusa e Kali Linux** na **DIO**, com foco na compreensão de *credential attacks*, *enumeration* de serviços e aplicação de *defensive mitigations* em ambiente controlado.

---

## Visão Geral do Projeto

Este projeto organiza a configuração do laboratório e os registros práticos de testes de autenticação e *enumeration* a partir do **Kali Linux** contra alvos controlados de laboratório (como **Metasploitable 2** e **DVWA**):

* **Environment & Topology:** Estrutura das *virtual machines* e segmentação de rede isolada (*host-only* / *internal network*) sem exposição externa.
* **Reconnaissance & Enumeration:** Identificação de *hosts* ativos, *open ports*, *service banners*, *shares* e *candidate usernames* antes de qualquer teste de credenciais.
* **FTP Brute Force (Medusa):** Simulação de tentativas de autenticação em serviço FTP com *wordlists* controladas e ajuste de *concurrency*.
* **Web Login Testing (DVWA):** Análise de formulários de *login* *web*, parâmetros de requisição, respostas HTTP e comportamento conforme o *security level* da aplicação.
* **SMB Enumeration, Password Spraying & `smbclient`:** *User enumeration* em SMB, *password spraying* (poucas senhas comuns em múltiplos *usernames*) e verificação de acesso a *SMB shares* com `smbclient`.
* **Defense & Limitations:** Registro de *tooling limitations* (*network latency*, *timeouts*, *rate limiting*, *tokens* de sessão/CSRF) e recomendações de mitigação (*strong passwords*, *MFA*, *account lockout*, *firewall* e *hardening* de serviços).

---

## Estrutura do Repositório

```text
cybersecurity-lab-dio/
├── docs/
│   ├── index.md
│   ├── environment/
│   │   └── lab-topology.md
│   ├── labs/
│   │   ├── reconnaissance.md
│   │   ├── enumeration.md
│   │   ├── ftp-brute-force.md
│   │   ├── web-login-dvwa.md
│   │   └── smb-password-spraying.md
│   ├── defense-and-limitations.md
│   └── assets/
│       └── images/
├── wordlists/
│   ├── sample-users.txt
│   └── sample-passwords.txt
├── mkdocs.yml
└── README.md