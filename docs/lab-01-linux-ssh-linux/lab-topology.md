## 1. Ambiente e Topologia (*Environment*)

A topologia adota um modelo híbrido: uma rede interna isolada no VirtualBox para administração local e uma instância Linux Server na AWS para simular acesso remoto externo via SSH.

### Segmentação de Rede

- **Segmento Local (VirtualBox — Rede Host-Only / Interna `192.168.56.0/24`):**
  - **Host Físico (Windows):** Gerencia o hipervisor e atua como ponto de partida administrativo.
  - **`samuelkalilinux` (`192.168.56.10`):** Estação de trabalho principal (Kali Linux com shell Zsh) usada para administrar os servidores e realizar auditorias.
  - **`samuelhost1` (`192.168.56.20`):** Servidor Linux local (Ubuntu Server sem interface gráfica) instalado do zero no VirtualBox para testes de administração, serviços SSH, permissões e usuários.
- **Segmento Nuvem (AWS EC2 — VPC / Sub-rede Pública):**
  - **`aws-linux-server` (IP Público Elástico/Dinâmico):** Instância Ubuntu Server na AWS protegida por *Security Group* (porta `22/TCP` liberada apenas para o IP de origem) e autenticada via par de chaves assimétricas (`ed25519` ou `.pem`).

### Inventário de Ativos

| Host / Instância | Plataforma | Papel no Cenário | Rede / Acesso |
| :--- | :--- | :--- | :--- |
| **`samuelkalilinux`** | VirtualBox | Estação de Administração / Auditoria | `192.168.56.10` (Host-Only) |
| **`samuelhost1`** | VirtualBox | Servidor Linux Local (Alvo/Alvo Admin) | `192.168.56.20` (Host-Only) |
| **`aws-linux-server`** | AWS EC2 | Servidor Linux em Nuvem (Produção Simulada) | IP Público AWS (`22/TCP` via SSH) |

### Pré-requisitos de Preparação

- Configurar a rede `Host-Only` (`vboxnet0`) no VirtualBox na faixa `192.168.56.0/24` (DHCP desativado para IPs estáticos).
- Instalar o Ubuntu Server na VM `samuelhost1` com o pacote `openssh-server` habilitado.
- Provisionar a instância EC2 na AWS, baixar a chave privada (`.pem`) e ajustar sua permissão no Zsh com `chmod 400 chave-aws.pem`.