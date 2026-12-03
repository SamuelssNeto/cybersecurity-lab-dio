## Topologia (Montando seu laboratório)

<pre><code><span style="color:#34d399;">MÁQUINA / HIERARQUIA</span>      │ <span style="color:#e5a93c;">INVENTÁRIO</span>              │ <span style="color:#38bdf8;">REDE / TIPO</span>            │ <span style="color:#38bdf8;">ENDEREÇO IP</span>
────────────────────────────┼────────────────────────────┼──────────────────────────┼─────────────────
<span style="color:#34d399;">Windows + WSL Kali Linux)</span> │ <span style="color:#e5a93c;">[Host]</span>                  │ <span style="color:#38bdf8;">Rede Base (Host-Only)</span>  │ <span style="color:#38bdf8;">10.13.0.2/24</span>
├── <a href="https://virtualbox.org" target="_blank" style="color:#34d399;">Oracle VirtualBox</a>     │ <span style="color:#e5a93c;">[Sub-rede Hypervisor]</span>   │ <span style="color:#38bdf8;">Host-Only</span>              │ <span style="color:#38bdf8;">10.13.0.0/24</span>
│   ├── <a href="https://kali.org" target="_blank" style="color:#34d399;">Kali Linux</a>        │ <span style="color:#e5a93c;">[Atacante]</span>              │ <span style="color:#38bdf8;">Host-Only</span>              │ <span style="color:#38bdf8;">10.13.0.254</span>
│   └── <a href="https://sourceforge.net" target="_blank" style="color:#34d399;">Metasploitable2</a>   │ <span style="color:#e5a93c;">[Alvo VM]</span>               │ <span style="color:#38bdf8;">Host-Only</span>              │ <span style="color:#38bdf8;">10.13.0.3</span>
└── <a href="https://docker.com" target="_blank" style="color:#34d399;">Docker</a>                │ <span style="color:#e5a93c;">[Sub-rede Containers]</span>   │ <span style="color:#38bdf8;">Bridge / Host Mapped</span>   │ <span style="color:#38bdf8;">10.13.0.0/24</span>
    └── <a href="https://github.com" target="_blank" style="color:#34d399;">DVWA</a>              │ <span style="color:#e5a93c;">[Alvo Container]</span>        │ <span style="color:#38bdf8;">Container (Porta 80)</span>   │ <span style="color:#38bdf8;">10.13.0.4:80</span></code></pre>

### Links

- [Oracle VirtualBox](https://virtualbox.org) - [Kali Linux](https://kali.org) - [Metasploitable](https://sourceforge.net) 
- [Docker](https://docker.com) - [DVWA](https://github.com) (DVWA pode ser baixado por um dos métodos abaixo)

```text
🔍 Search Docker                     PowerShell 
                                      
vulnerables/web-dvwa                 docker pull vulnerables/web-dvwa
```

---

## Guia Prático de Endereçamento para Redes de Laboratório

### 1. Escolha da Faixa e da Sub-rede
* **Bloco privado:** Utilize o espaço privado **`10.0.0.0/8`** (permitindo sub-redes desde `10.0.0.0/24` até `10.255.255.0/24`).
* **Sub-redes incomuns:** Prefira faixas `/24` menos convencionais (como `10.13.0.0/24`, `10.0.35.0/24` ou `10.77.0.0/24`). Isso evita conflitos com roteadores domésticos (`192.168.0.0/16`) e redes corporativas padrão (`10.0.0.0/24` ou `172.16.0.0/12`).
* **Máscara de sub-rede:** Nas configurações de placa de rede das máquinas, insira apenas o IP no campo de endereço e utilize **`255.255.255.0`** (equivalente ao `/24`) no campo de máscara.

---

### 2. Convenção e Reserva de IPs (Exemplo: `10.13.0.0/24`)
Adote uma estrutura fixa para facilitar a leitura de *logs*, varreduras (*scans*) e capturas de pacotes:

| Endereço IP | Final / CIDR | Função / Destino | Observação: <span style="color: #ed6b07;">Reservado</span> \| <span style="color: #0ccdf4;">Recomendado</span> |
| :--- | :--- | :--- | :--- |
| 10.13.0.<span style="color: #ed6b07;">0</span> | <span style="color: #ed6b07;">.0/24</span> | <span style="color: #ed6b07;">Endereço de Rede</span> | Reservado (não atribuir a nenhum dispositivo). |
| 10.13.0.<span style="color: #ed6b07;">1</span> | <span style="color: #ed6b07;">.1/24</span> | <span style="color: #ed6b07;">Gateway Virtual</span> | Reservado. Manter livre enquanto a rede for Host-Only; será ocupado caso a rede passe a ter roteamento/acesso externo. |
| 10.13.0.<span style="color: #0ccdf4;">2</span> | <span style="color: #0ccdf4;">.2/24</span> | <span style="color: #0ccdf4;">Adaptador Principal (Host)</span> | IP da interface virtual no sistema operacional hospedeiro (ex.: Windows) para comunicação interna. |
| 10.13.0.<span style="color: #0ccdf4;">3 até .253</span> | <span style="color: #0ccdf4;">.3/24</span><br><span style="color: #0ccdf4;">.4/24</span> | <span style="color: #0ccdf4;">Máquinas Alvo (VMs)</span> | 10.13.0.<span style="color: #0ccdf4;"> 3 </span> - Metasploitable2<br>10.13.0.<span style="color: #0ccdf4;"> 4 </span> - DVWA ... etc |
| 10.13.0.<span style="color: #0ccdf4;">254</span> | <span style="color: #0ccdf4;">.254/24</span> | <span style="color: #0ccdf4;">Máquina Atacante (Kali Linux)</span> | Último IP útil do octeto, facilitando identificar a origem dos testes nos registros de rede. |
| 10.13.0.<span style="color: #ed6b07;">255</span> | <span style="color: #ed6b07;">.255/24</span> | <span style="color: #ed6b07;">Endereço de Broadcast</span> | Reservado (não atribuir a nenhum dispositivo). |

### Segmentação de Rede

- **Segmento Local (VirtualBox — Rede Host-Only / Interna `10.13.0.0/24`):**
  - **Host Físico (Windows — `10.13.0.2`):** Gerencia o hipervisor VirtualBox, o Docker Engine e o armazenamento local (`C:\workspace\Windows-SOs`).
  - **`samuelkalilinux` (`10.13.0.254`):** Estação atacante (Kali Linux com shell Zsh) equipada com `medusa`, `smbclient`, `enum4linux`, `ftp` e `curl`.
  - **`metasploitable2` (`10.13.0.3`):** Alvo Linux intencionalmente vulnerável simulando um servidor corporativo mal configurado, hospedando os serviços **SMB (`139/445/TCP`)** e **FTP (`21/TCP`)**.
- **Camada de Aplicação Web (Docker Container):**
  - **`samuelhost2` / `web-dvwa` (`10.13.0.4:80`):** Contêiner `vulnerables/web-dvwa` expondo o endpoint `/vulnerabilities/brute/` na porta `80/TCP` para análise de formulários web, cookies de sessão e comportamento por *security level*.

### Inventário de Ativos

| Host / Container | Plataforma | Papel no Cenário | Rede / Serviços Alvo |
| :--- | :--- | :--- | :--- |
| **`samuelkalilinux`** | VirtualBox (Kali Linux / Zsh) | Estação Atacante (`medusa`, `smbclient`) | `10.13.0.254` (Host-Only) |
| **`metasploitable2`** | VirtualBox (Metasploitable 2) | Alvo Corporativo (SMB & FTP) | `10.13.0.3` (`139/445/TCP`, `21/TCP`) |
| **`web-dvwa`** | Docker (`vulnerables/web-dvwa`) | Alvo Web (Formulário de Login) | `10.13.0.4:80` (`HTTP/TCP`) |

### Ecossistema de Ferramentas de Autenticação no Kali Linux

Antes da execução prática, vale situar o **Medusa** frente às demais ferramentas clássicas abordadas no módulo:

| Ferramenta | Protocolos / Foco Principal | Característica Técnica |
| :--- | :--- | :--- |
| **Medusa** | SMB, HTTP, FTP, SSH, Telnet | Execução paralela baseada em *threads* (`-t`) e arquitetura modular (`-M`), ideal para *password spraying* rápido em serviços de rede. |
| **THC-Hydra** | Mais de 50 protocolos (SSH, HTTP, SMB, RDP) | Altamente flexível e tradicional, porém baseada em processos (*forking*) em vez de *threads* leves. |
| **Ncrack** | RDP, SSH, SMB, HTTP, VNC | Desenvolvida pela equipe do Nmap com foco em gerenciamento dinâmico de *timing* de rede. |
| **Patator** | Multi-propósito (HTTP, SMB, LDAP, SQL) | Modularidade granular com controle avançado sobre respostas e regras de filtragem. |
| **WPScan / John** | WordPress / Hashes Offline | Especializadas respectivamente em enumeração/ataque a CMS WordPress e quebra *offline* de hashes capturados. |

### Pré-requisitos de Preparação

- Configurar o adaptador de rede das máquinas virtuais no VirtualBox como **Placa Exclusiva de Hospedeiro (*Host-Only Adapter*)** na faixa `10.13.0.0/24` (Host em `10.13.0.2`).
- Iniciar a VM `metasploitable2` (`10.13.0.3`) e confirmar a disponibilidade dos serviços Samba (`139/445`) e FTP (`21`).
- Subir o contêiner do **DVWA** (*Damn Vulnerable Web Application*) mapeando a porta `80`:
  ```zsh
  docker run -d --name dvwa -p 80:80 vulnerables/web-dvwa
  ```
