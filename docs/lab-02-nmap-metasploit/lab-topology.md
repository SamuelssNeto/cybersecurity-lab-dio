## 1. Ambiente e Topologia (*Environment*)

A topologia opera em uma rede virtual isolada (`192.168.56.0/24`) no [Oracle VM VirtualBox](https://www.virtualbox.org/), garantindo que os pacotes de sondagem e varredura gerados pelo **Nmap** fiquem restritos ao laboratório local sem alcance à rede externa.

![Topologia Isolada — Nmap e Metasploitable 2](./img/topologia-nmap-metasploitable2.svg)

### Segmentação de Rede

- **Segmento Local (VirtualBox — Rede Host-Only / Interna `192.168.56.0/24`):**
  - **Host Físico (Windows):** Gerencia o hipervisor VirtualBox e a rede virtual isolada (`C:\workspace\Windows-SOs`).
  - **`samuelkalilinux` (`192.168.56.10`):** Estação de trabalho auditora (Kali Linux com shell Zsh) equipada com [Nmap](https://nmap.org/) e scripts NSE (*Nmap Scripting Engine*).
  - **`metasploitable2` (`192.168.56.25`):** Máquina virtual intencionalmente vulnerável (Ubuntu 8.04) configurada com múltiplos serviços legados e portas abertas para exercícios de descoberta e enumeração.

### Inventário de Ativos

| Host / VM | Plataforma | Papel no Cenário | Rede / Serviços Principais |
| :--- | :--- | :--- | :--- |
| **`samuelkalilinux`** | VirtualBox (Kali Linux / Zsh) | Estação Auditora (Nmap / NSE) | `192.168.56.10` (Host-Only) |
| **`metasploitable2`** | VirtualBox (Metasploitable 2) | Alvo Vulnerável (Superfície de Ataque) | `192.168.56.25` (FTP, SSH, Telnet, HTTP, SMB, MySQL) |

### Pré-requisitos de Preparação

- Configurar o adaptador de rede de ambas as VMs no VirtualBox como **Placa Exclusiva de Hospedeiro (*Host-Only Adapter*)** na faixa `192.168.56.0/24`.
- Iniciar a VM `metasploitable2`, autenticar com as credenciais padrão (`msfadmin` / `msfadmin`) e confirmar o endereço IP atribuído com `ifconfig`.
- Criar o diretório de trabalho no Zsh do `samuelkalilinux` para armazenar os relatórios gerados pelo Nmap:
  ```zsh
  mkdir -p ~/labs/nmap-metasploitable2 && cd ~/labs/nmap-metasploitable2













# Reconnaissance

> **Aviso de laboratório:** Executado exclusivamente dentro da rede isolada do laboratório contra alvos autorizados.

## Objetivo
Identificar *hosts* ativos, portas abertas (*open ports*) e serviços expostos na rede antes de iniciar etapas de *enumeration* ou testes de autenticação.

## Registro de Comandos e Observações
- Documente aqui os endereços IP dos alvos, parâmetros de *scan* e serviços identificados.
'@ | Set-Content -Path "docs/labs/reconnaissance.md" -Encoding UTF8

cat <<'EOF' > docs/labs/enumeration.md
# Enumeration

> **Aviso de laboratório:** Executado exclusivamente dentro da rede isolada do laboratório contra alvos autorizados.

## Objetivo
Coletar *banners* de serviços, informações de compartilhamentos (*shares*) e possíveis nomes de usuário (*candidate usernames*) nos alvos acessíveis antes dos testes de credenciais.

## Registro de Comandos e Observações
- Documente aqui os achados de *enumeration* para serviços FTP, *web* e SMB.

Abaixo está a estrutura completa do PTES (Penetration Testing Execution Standard) adaptada especificamente para um laboratório focado em Reconhecimento, Varredura, Enumeração e Mapeamento de Superfície de Ataque utilizando Kali Linux, Nmap e Metasploitable 2.
Como o foco aqui é a descoberta e análise de vulnerabilidades (e não um ataque específico de força bruta), o peso maior do relatório fica nas Etapas 3, 4 e 7, deixando explícito até onde o teste vai.

Relatório Técnico: Mapeamento de Superfície de Ataque e Enumeração com Nmap (PTES)

Contexto: Documentação técnica desenvolvida para aprendizado, registro e formação profissional em cibersegurança, aplicando as diretrizes do padrão PTES para descoberta de ativos, enumeração de serviços e análise de vulnerabilidades em ambiente controlado.

Parte 1: Ambiente (Environment)


1.1 Topologia e Configuração de Rede

• Hypervisor: VirtualBox / VMware Workstation (ajustar conforme seu uso)
• Modo de Rede: Host-Only Adapter (192.168.56.0/24)
• Isolamento: Rede totalmente isolada sem acesso à internet (Bridge desativado) para evitar varreduras acidentais fora de escopo e impedir que o Metasploitable 2 — um sistema propositalmente vulnerável — fique exposto na rede local.
Mostrar código
Baixar SVG do diagrama

1.2 Inventário e Preparação Base

• Atacante (192.168.56.10): Kali Linux atualizado, com nmap e base de scripts NSE (Nmap Scripting Engine) atualizada (sudo nmap --script-updatedb).
• Alvo (192.168.56.20): VM Metasploitable 2 configurada com IP estático na interface eth0 e serviços padrão inicializados.
• Validação de Conectividade: Confirmada antes da varredura via ping -c 3 192.168.56.20.

Parte 2: Metodologia PTES Aplicada ao Laboratório


Etapa 1: Interações Pré-Engajamento (Pre-engagement)

• Escopo Autorizado: Exclusivamente o endereço IP 192.168.56.20 (todas as 65.535 portas TCP e principais portas UDP).
• Regras de Engajamento: Autorizada a execução de varreduras ativas de portas, detecção de versões, fingerprinting de sistema operacional e scripts NSE não destrutivos (safe e vuln). Proibidos testes de negação de serviço (DoS).

Etapa 2: Coleta de Inteligência (Intelligence Gathering / OSINT)

• Status no Lab: Omitida (Não se aplica).
• Justificativa: Por tratar-se de uma máquina virtual offline em rede privada, não existem domínios públicos, registros WHOIS, certificados SSL públicos ou presença em mecanismos de busca para coleta passiva. O teste inicia-se diretamente na interação ativa com a rede.

Etapa 3: Modelagem de Ameaças (Threat Modeling)

• Perfil do Alvo: Servidor Linux legado com múltiplos serviços de rede expostos simultaneamente (arquivos, banco de dados, web, acesso remoto).
• Foco da Análise: Identificar portas abertas desnecessárias, protocolos inseguros (texto claro) e versões de software obsoletas com vulnerabilidades públicas conhecidas (CVEs).

Etapa 4: Análise de Vulnerabilidades (Varredura, Enumeração e Mapeamento)

Esta é a etapa central do laboratório, dividida em camadas de profundidade com o Nmap:
1. Descoberta de Host na Rede (Host Discovery):bash
sudo nmap -sn 192.168.56.0/24
Use o código com cuidado.

	• Objetivo: Confirmar que o alvo 192.168.56.20 está ativo na sub-rede.
2. Varredura Rápida de Portas TCP (SYN Scan):bash
sudo nmap -sS -p- --min-rate 5000 192.168.56.20
Use o código com cuidado.

	• Objetivo: Mapear todas as portas TCP abertas (de 1 a 65535) de forma rápida.
3. Enumeração de Serviços, Versões e Sistema Operacional:bash
sudo nmap -sV -sC -O -p 21,22,23,25,80,139,445,3306,5432,8180 192.168.56.20 -oN enum_metasploitable.txt
Use o código com cuidado.

	• Objetivo: Identificar os daemons exatos, versões (ex.: vsftpd 2.3.4, OpenSSH 4.7p1, Apache 2.2.8, Samba 3.0.20), executar scripts padrão (-sC) e salvar a evidência em arquivo (-oN).
4. Varredura de Vulnerabilidades com Scripts NSE:bash
sudo nmap --script vuln -p 21,80,139,445 192.168.56.20
Use o código com cuidado.

	• Objetivo: Validar automaticamente falhas críticas conhecidas (como o backdoor do vsftpd 2.3.4 ou falhas SMB/HTTP) sem realizar a exploração invasiva completa.

Etapa 5: Exploração (Exploitation)

• Status no Lab: Fora de escopo (Opcional para etapas futuras).
• Justificativa: O objetivo deste laboratório encerra-se no mapeamento da superfície de ataque e na identificação de CVEs. A exploração ativa das falhas encontradas fica reservada para um laboratório subsequente (ex.: usando Metasploit Framework).

Etapa 6: Pós-Exploração (Post-Exploitation)

• Status no Lab: Não se aplica (visto que não houve obtenção de shell/acesso na Etapa 5).

Etapa 7: Relatório e Mapeamento da Superfície de Ataque (Reporting & Mitigations)

Consolidação dos principais pontos de entrada identificados no Metasploitable 2 e suas respectivas correções:

Porta / Protocolo	Serviço e Versão Detectada	Risco / Vulnerabilidade Identificada	Recomendação de Mitigação
21/tcp (FTP)	vsftpd 2.3.4	Crítico: Versão contém backdoor conhecido (CVE-2011-2523) que abre shell remoto.	Atualizar imediatamente o pacote vsftpd ou substituir por SFTP.
23/tcp (Telnet)	Linux telnetd	Alto: Transmissão de credenciais e dados em texto claro na rede.	Desativar o serviço Telnet e utilizar exclusivamente SSH atualizado.
139, 445/tcp (SMB)	Samba 3.0.20-Debian	Crítico: Vulnerável à execução remota de código via username map script (CVE-2007-2447).	Atualizar o Samba, bloquear acesso externo via firewall e desativar Null Sessions.
3306/tcp (MySQL)	MySQL 5.0.51a	Alto: Banco de dados exposto diretamente na rede aceitando conexões remotas.	Vincular o serviço apenas ao 127.0.0.1 (bind-address) e exigir senha forte para root.
80, 8180/tcp (HTTP)	Apache 2.2.8 / Tomcat 5.5	Alto: Servidores web obsoletos com painéis administrativos e apps vulneráveis expostos.	Atualizar servidores web, remover aplicações de exemplo e restringir painéis administrativos.

Você gostaria de complementar esse relatório com mais algum item? Posso ajudar a montar:
• Uma tabela explicando cada flag do Nmap usada (-sS, -sV, -sC, -O, --script vuln) para enriquecer a parte didática
• A lista de limitações do Nmap (Tooling Limitations) durante a varredura (ex.: falsos positivos em detecção de versão ou impacto de firewalls)
• A continuação direta deste relatório criando o Lab 02 (Etapa 5: Exploração com Metasploit)
