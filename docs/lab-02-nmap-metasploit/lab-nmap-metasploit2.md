2. Laboratório Prático (Padrão PTES)
Este laboratório consolida as técnicas de descoberta de ativos, varredura de portas, detecção de serviços e enumeração de vulnerabilidades com Nmap contra o Metasploitable 2, estruturado nas fases aplicáveis do PTES (Penetration Testing Execution Standard):

1. Pre-engagement Interactions (Escopo e Regras)
Documentar antes de iniciar qualquer varredura ativa na rede:

Alvo autorizado: Exclusivamente o endereço 192.168.56.25 (metasploitable2) dentro da sub-rede 192.168.56.0/24.

Restrições operacionais: Proibido direcionar varreduras agressivas (-A ou -T5) fora da interface Host-Only.

Objetivo técnico: Mapear todas as portas TCP/UDP abertas, identificar versões exatas de serviços (banner grabbing), detectar o sistema operacional e enumerar vulnerabilidades conhecidas via scripts NSE.

2. Intelligence Gathering (Descoberta de Hosts e Port Scanning)
Executar a partir do terminal Zsh no samuelkalilinux seguindo uma abordagem progressiva (da varredura silenciosa até a detecção detalhada):

Descoberta de hosts ativos (Ping Sweep / ARP Scan):

Bash
sudo nmap -sn 192.168.56.0/24
Varredura rápida das 1.000 portas mais comuns (TCP SYN Stealth Scan):

Bash
sudo nmap -sS -T4 192.168.56.25
Varredura completa de todas as 65.535 portas TCP (-p-):

Bash
sudo nmap -sS -p- --min-rate 1000 192.168.56.25 -oN full_ports.txt
Detecção de versões de serviços e sistema operacional (Service & OS Fingerprinting):

Bash
sudo nmap -sV -O -p 21,22,23,25,80,139,445,3306,5432,8180 192.168.56.25 -oN services_os.txt
3. Threat Modeling & Vulnerability Analysis (Enumeração com Nmap NSE)
Utilizar o Nmap Scripting Engine (NSE) para enumerar falhas específicas nos serviços identificados durante o fingerprinting:

Execução de scripts padrão de enumeração (-sC):

Bash
sudo nmap -sC -sV -p 21,22,80,139,445 192.168.56.25 -oN default_scripts.txt
Varredura direcionada de vulnerabilidades (--script vuln):

Bash
sudo nmap --script vuln -p 21,80,139,445 192.168.56.25 -oN vuln_scan.txt
Principais achados esperados no Metasploitable 2:

Porta 21/TCP (vsftpd 2.3.4): Presença de backdoor crítico (CVE-2011-2523) detectado pelo script ftp-vsftpd-backdoor.

Porta 23/TCP (Telnet): Comunicação em texto claro permitindo interceptação de credenciais.

Portas 139/445/TCP (Samba 3.0.20): Vulnerável a execução remota de código (Command Execution via username map script — CVE-2007-2447).

Porta 80/TCP / 8180/TCP (Apache / Tomcat): Diretórios administrativos expostos (/phpMyAdmin/, /dav/, /manager/html).

4. Exploitation (Validação Controlada dos Achados)
Confirmar a veracidade das vulnerabilidades apontadas pelo Nmap sem comprometer a disponibilidade da VM alvo:

Validação de FTP Anônimo (Porta 21/TCP):

Bash
ftp 192.168.56.25
Enumeração de compartilhamentos SMB sem autenticação (Porta 445/TCP):

Bash
smbclient -L //192.168.56.25 -N
Verificação de acesso remoto via Telnet (Porta 23/TCP):

Bash
telnet 192.168.56.25
5. Post-Exploitation (Mapeamento de Impacto)
Avaliar o nível de exposição caso um atacante explore os serviços enumerados:

Serviços como vsftpd 2.3.4 e Samba 3.0.20 executam com privilégios elevados (root), permitindo comprometimento total do sistema operacional a partir de uma única porta exposta.

Credenciais trafegadas via Telnet ou FTP podem ser reutilizadas em outros serviços ativos na mesma máquina (SSH, MySQL, PostgreSQL).

6. Reporting (Documentação e Mitigação)
Consolidar os arquivos de saída do Nmap (full_ports.txt, services_os.txt, vuln_scan.txt) no repositório de estudo junto com as recomendações técnicas:

Desativação de protocolos inseguros: Substituir Telnet (23/TCP) e FTP (21/TCP) por SSH (22/TCP) e SFTP.

Atualização de pacotes e gestão de patches: Atualizar vsftpd e Samba para versões suportadas e livres das falhas CVE-2011-2523 e CVE-2007-2447.

Redução da superfície de ataque: Desabilitar serviços não utilizados e aplicar regras de firewall (iptables/ufw) bloqueando portas internas desnecessárias.