## 2. Laboratório Prático (Padrão PTES)

Este laboratório consolida os cinco cursos do módulo (**Introdução ao Linux**, **Instalando o Linux**, **Acesso Remoto**, **Manipulando Arquivos** e **Gerenciando Usuários**) estruturado nas fases aplicáveis do **PTES**:

### 1. Pre-engagement Interactions (Escopo e Regras)

- Documentar antes de executar qualquer comando.
- Definir os limites operacionais do laboratório para evitar alterações fora do escopo:
  - **Alvos autorizados:** `192.168.56.20` (`samuelhost1`) e o IP público da instância `aws-linux-server`.
  - **Objetivo técnico:** Validar o provisionamento de servidores Linux (local e nuvem), endurecer (*hardening*) o acesso remoto SSH, estruturar diretórios de auditoria e aplicar o princípio do menor privilégio no gerenciamento de usuários e grupos.

### 2. Intelligence Gathering (Reconhecimento e Coleta de Estado)

- Executar a partir do Zsh no `samuelkalilinux`.
- Mapear a conectividade, interfaces de rede, versão do kernel e serviços ativos nos servidores provisionados:
  - **Teste de alcance local:** `ping -c 4 192.168.56.20`
  - **Acesso remoto ao servidor local:** `ssh usuario@192.168.56.20`
  - **Acesso remoto à instância AWS:** `ssh -i ~/.ssh/chave-aws.pem ubuntu@<IP_PUBLICO_AWS>`
  - **Coleta de informações do sistema (dentro de cada servidor):**
    - Identificar distribuição e kernel: `uname -a && cat /etc/os-release`
    - Verificar interfaces e IPs: `ip a`
    - Confirmar serviço SSH ativo: `systemctl status ssh`

### 3. Vulnerability Analysis (Auditoria de Configuração e Permissões)

- Identificar falhas padrão pós-instalação.
- Inspecionar configurações inseguras comuns em instalações recém-criadas (VirtualBox e AWS):
  - **Auditoria do daemon SSH:** Verificar em `/etc/ssh/sshd_config` se o login direto como `root` (`PermitRootLogin`) ou autenticação por senha fraca (`PasswordAuthentication`) estão habilitados.
  - **Auditoria de usuários e privilégios:** Listar contas com shell válido (`grep -v '/nologin\|/false' /etc/passwd`) e verificar quem possui acesso ao `sudo` (`getent group sudo`).
  - **Auditoria de sistema de arquivos:** Buscar arquivos com permissões excessivas (`777`) ou binários SUID inesperados em `/home` e `/var`.

### 4. Post-Exploitation / Administração Avançada (Manipulação e Hardening)

- Aplicar controles de acesso e organização de arquivos.
- Executar as tarefas práticas de manipulação de arquivos e gestão de identidades propostas nos cursos do módulo:
  - **Gerenciamento de Usuários e Grupos:**
    - Criar um grupo dedicado para analistas: `sudo groupadd secops`
    - Criar um usuário administrativo sem usar `root`: `sudo useradd -m -s /bin/bash -G secops,sudo analista_sec` e definir senha forte (`sudo passwd analista_sec`).
  - **Manipulação de Arquivos e Permissões:**
    - Criar a estrutura de diretórios de logs e relatórios: `sudo mkdir -p /opt/auditoria/{logs,relatorios}`
    - Restringir a propriedade ao grupo `secops`: `sudo chown -R root:secops /opt/auditoria`
    - Aplicar permissão estrita (`750` para diretórios, `640` para arquivos): `sudo chmod -R 750 /opt/auditoria`
    - Redirecionar evidências de sistema para arquivo: `ss -tulnp > /opt/auditoria/logs/portas_abertas.txt`
  - **Autenticação por Chave SSH no VirtualBox:** Copiar a chave pública do `samuelkalilinux` (`ssh-copy-id analista_sec@192.168.56.20`) para eliminar o uso de senhas no login remoto, espelhando o padrão de segurança da AWS.

### 5. Reporting (Documentação de Evidências)

- Registrar resultados no repositório de estudo.
- Consolidar o relatório final do laboratório contendo:
  - Capturas ou saídas de texto comprovando a criação dos usuários, grupos e permissões (`ls -ld /opt/auditoria` e `id analista_sec`).
  - Comparativo técnico entre o modelo de segurança de rede do **VirtualBox** (isolamento