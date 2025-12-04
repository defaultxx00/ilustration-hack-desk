// Sistema de Administração Corporativa - CyberShield Admin
// Script principal com todas as funcionalidades

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar componentes
    initializeClock();
    initializeCharts();
    initializeLogs();
    initializeThreats();
    initializeMenu();
    initializeAttackAlert();
    
    // Simular ataques periódicos (para demonstração)
    simulateRandomAttacks();
});

// =================== RELÓGIO E DATA ===================
function initializeClock() {
    function updateDateTime() {
        const now = new Date();
        
        // Atualizar hora
        const timeStr = now.toLocaleTimeString('pt-BR', { hour12: false });
        document.getElementById('currentTime').textContent = timeStr;
        
        // Atualizar data
        const dateStr = now.toLocaleDateString('pt-BR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.getElementById('currentDate').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
        
        // Atualizar último update no footer
        document.getElementById('lastUpdate').textContent = 
            `Hoje, ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    // Atualizar a cada segundo
    updateDateTime();
    setInterval(updateDateTime, 1000);
}

// =================== GRÁFICOS ===================
function initializeCharts() {
    // Configurações comuns
    const gridColor = 'rgba(255, 255, 255, 0.1)';
    const textColor = 'rgba(255, 255, 255, 0.7)';
    
    // Gráfico de Atividade do Sistema
    const activityCtx = document.getElementById('activityChartCanvas').getContext('2d');
    new Chart(activityCtx, {
        type: 'line',
        data: {
            labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
            datasets: [
                {
                    label: 'Downloads',
                    data: [12, 19, 8, 24, 32, 28, 15],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Modificações',
                    data: [8, 12, 6, 18, 22, 16, 10],
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Remoções',
                    data: [3, 5, 2, 8, 6, 4, 2],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: textColor }
                }
            },
            scales: {
                x: {
                    grid: { color: gridColor },
                    ticks: { color: textColor }
                },
                y: {
                    grid: { color: gridColor },
                    ticks: { color: textColor },
                    beginAtZero: true
                }
            }
        }
    });
    
    // Gráfico de Tráfego de Rede
    const networkCtx = document.getElementById('networkChartCanvas').getContext('2d');
    new Chart(networkCtx, {
        type: 'bar',
        data: {
            labels: ['Web', 'Email', 'FTP', 'SSH', 'Database', 'API'],
            datasets: [
                {
                    label: 'Tráfego (GB)',
                    data: [45, 32, 18, 24, 38, 42],
                    backgroundColor: [
                        'rgba(0, 180, 216, 0.8)',
                        'rgba(0, 102, 204, 0.8)',
                        'rgba(30, 64, 175, 0.8)',
                        'rgba(76, 29, 149, 0.8)',
                        'rgba(126, 34, 206, 0.8)',
                        'rgba(168, 85, 247, 0.8)'
                    ],
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: textColor }
                }
            },
            scales: {
                x: {
                    grid: { color: gridColor },
                    ticks: { color: textColor }
                },
                y: {
                    grid: { color: gridColor },
                    ticks: { color: textColor },
                    beginAtZero: true
                }
            }
        }
    });
}

// =================== LOGS DO SISTEMA ===================
function initializeLogs() {
    // Dados de exemplo para logs
    const logData = [
        {
            timestamp: '2024-01-15 14:32:45',
            type: 'download',
            file: 'relatorio_financeiro_q4.pdf',
            user: 'carlos.silva',
            ip: '192.168.1.105',
            location: 'PC-Carlos',
            status: 'completed'
        },
        {
            timestamp: '2024-01-15 14:30:12',
            type: 'modify',
            file: 'database_config.yml',
            user: 'admin',
            ip: '10.0.0.1',
            location: 'Servidor-Primario',
            status: 'completed'
        },
        {
            timestamp: '2024-01-15 14:28:33',
            type: 'delete',
            file: 'temp_cache.log',
            user: 'sistema',
            ip: '192.168.1.200',
            location: 'Backup-Server',
            status: 'completed'
        },
        {
            timestamp: '2024-01-15 14:25:47',
            type: 'download',
            file: 'clientes_database.sql',
            user: 'maria.oliveira',
            ip: '192.168.1.110',
            location: 'PC-Maria',
            status: 'failed'
        },
        {
            timestamp: '2024-01-15 14:22:19',
            type: 'modify',
            file: 'api_endpoints.js',
            user: 'dev.backend',
            ip: '10.0.0.45',
            location: 'Dev-Server',
            status: 'completed'
        },
        {
            timestamp: '2024-01-15 14:20:05',
            type: 'download',
            file: 'security_audit_report.docx',
            user: 'joao.security',
            ip: '192.168.1.120',
            location: 'Sec-Workstation',
            status: 'completed'
        },
        {
            timestamp: '2024-01-15 14:18:32',
            type: 'delete',
            file: 'old_backup.tar.gz',
            user: 'backup.system',
            ip: '192.168.1.250',
            location: 'Storage-01',
            status: 'completed'
        },
        {
            timestamp: '2024-01-15 14:15:27',
            type: 'modify',
            file: 'firewall_rules.json',
            user: 'network.admin',
            ip: '10.0.0.10',
            location: 'Firewall-Main',
            status: 'warning'
        }
    ];
    
    // Popular tabela de logs
    const tableBody = document.getElementById('logsTableBody');
    
    logData.forEach(log => {
        const row = document.createElement('tr');
        
        // Determinar classe CSS baseada no tipo
        const typeClass = `log-type ${log.type}`;
        const typeText = log.type === 'download' ? 'Download' : 
                        log.type === 'delete' ? 'Remoção' : 'Modificação';
        
        // Determinar status
        const statusClass = log.status === 'completed' ? 'success' : 
                           log.status === 'failed' ? 'danger' : 'warning';
        const statusText = log.status === 'completed' ? 'Concluído' : 
                          log.status === 'failed' ? 'Falhou' : 'Atenção';
        
        row.innerHTML = `
            <td>${log.timestamp}</td>
            <td><span class="${typeClass}">${typeText}</span></td>
            <td>${log.file}</td>
            <td>${log.user}</td>
            <td>${log.ip}</td>
            <td>${log.location}</td>
            <td><span class="log-status ${statusClass}">${statusText}</span></td>
        `;
        
        tableBody.appendChild(row);
    });
}

function filterLogs(type) {
    const rows = document.querySelectorAll('#logsTableBody tr');
    const buttons = document.querySelectorAll('.tab-actions .action-btn');
    
    // Remover classe ativa de todos os botões
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Adicionar classe ativa ao botão clicado
    event.target.classList.add('active');
    
    // Filtrar linhas
    rows.forEach(row => {
        const logType = row.querySelector('.log-type').textContent.toLowerCase();
        
        if (type === 'all' || logType.includes(type)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function exportLogs() {
    showNotification('Exportando logs...', 'info');
    setTimeout(() => {
        showNotification('Logs exportados com sucesso!', 'success');
    }, 1500);
}

// =================== ANÁLISE DE SEGURANÇA ===================
function initializeThreats() {
    // Dados de exemplo para ameaças
    const threatsData = [
        {
            file: 'payment_gateway.dll',
            path: 'C:\\Program Files\\FinanceApp\\modules\\',
            threat: 'Trojan.Banker',
            severity: 'critical',
            detected: '2024-01-15 13:45:22'
        },
        {
            file: 'user_session.php',
            path: '/var/www/html/app/controllers/',
            threat: 'SQL Injection Vulnerability',
            severity: 'high',
            detected: '2024-01-15 12:30:15'
        },
        {
            file: 'config_backup.tar',
            path: '/backups/weekly/',
            threat: 'Sensitive Data Exposure',
            severity: 'high',
            detected: '2024-01-15 11:20:33'
        },
        {
            file: 'update_helper.exe',
            path: 'C:\\Windows\\Temp\\',
            threat: 'Potentially Unwanted Program',
            severity: 'medium',
            detected: '2024-01-15 10:15:47'
        },
        {
            file: 'analytics_script.js',
            path: '/var/www/html/public/js/',
            threat: 'Cryptojacking Script',
            severity: 'high',
            detected: '2024-01-15 09:42:18'
        },
        {
            file: 'old_database.bak',
            path: '\\\\NAS\\archives\\',
            threat: 'Unencrypted Backup',
            severity: 'medium',
            detected: '2024-01-15 08:55:12'
        }
    ];
    
    // Popular tabela de ameaças
    const tableBody = document.getElementById('threatsTableBody');
    
    threatsData.forEach(threat => {
        const row = document.createElement('tr');
        
        // Determinar classe de severidade
        const severityClass = `severity-badge ${threat.severity}`;
        const severityText = threat.severity === 'critical' ? 'CRÍTICA' :
                            threat.severity === 'high' ? 'ALTA' :
                            threat.severity === 'medium' ? 'MÉDIA' : 'BAIXA';
        
        row.innerHTML = `
            <td><strong>${threat.file}</strong></td>
            <td><code>${threat.path}</code></td>
            <td>${threat.threat}</td>
            <td><span class="${severityClass}">${severityText}</span></td>
            <td>${threat.detected}</td>
            <td>
                <div class="threat-actions">
                    <button class="threat-btn quarantine" onclick="quarantineFile('${threat.file}')">
                        <i class="fas fa-box"></i> Quarentena
                    </button>
                    <button class="threat-btn delete" onclick="deleteFile('${threat.file}')">
                        <i class="fas fa-trash"></i> Excluir
                    </button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

function scanSystem() {
    showNotification('Iniciando varredura completa do sistema...', 'info');
    
    // Simular progresso da varredura
    let progress = 0;
    const interval = setInterval(() => {
        progress += 10;
        document.getElementById('threatLevel').style.width = `${progress}%`;
        
        if (progress >= 85) {
            clearInterval(interval);
            
            // Adicionar nova ameaça (simulação)
            const tableBody = document.getElementById('threatsTableBody');
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td><strong>new_threat.exe</strong></td>
                <td><code>C:\\Users\\Public\\Downloads\\</code></td>
                <td>Ransomware.Petya</td>
                <td><span class="severity-badge critical">CRÍTICA</span></td>
                <td>${new Date().toLocaleString('pt-BR')}</td>
                <td>
                    <div class="threat-actions">
                        <button class="threat-btn quarantine" onclick="quarantineFile('new_threat.exe')">
                            <i class="fas fa-box"></i> Quarentena
                        </button>
                        <button class="threat-btn delete" onclick="deleteFile('new_threat.exe')">
                            <i class="fas fa-trash"></i> Excluir
                        </button>
                    </div>
                </td>
            `;
            tableBody.insertBefore(newRow, tableBody.firstChild);
            
            // Atualizar notificações
            const threatCount = document.getElementById('threatNotifications');
            threatCount.textContent = parseInt(threatCount.textContent) + 1;
            
            showNotification('Varredura completa! Nova ameaça detectada.', 'warning');
        }
    }, 300);
}

function quarantineAll() {
    showNotification('Colocando todas as ameaças em quarentena...', 'info');
    
    setTimeout(() => {
        document.getElementById('threatNotifications').textContent = '0';
        document.getElementById('threatLevel').style.width = '15%';
        showNotification('Todas as ameaças foram colocadas em quarentena!', 'success');
    }, 2000);
}

function quarantineFile(filename) {
    showNotification(`Arquivo ${filename} colocado em quarentena.`, 'warning');
}

function deleteFile(filename) {
    if (confirm(`Tem certeza que deseja excluir permanentemente o arquivo ${filename}?`)) {
        showNotification(`Arquivo ${filename} excluído permanentemente.`, 'success');
    }
}

function suggestFix(type) {
    const fixes = {
        sql: 'Solução: Use prepared statements. Exemplo: db.query("SELECT * FROM users WHERE id = ?", [userId], callback)',
        exposure: 'Solução: Implemente data masking. Exemplo: return { id: user.id, name: user.name, email: user.email }'
    };
    
    showNotification(fixes[type] || 'Correção sugerida no console.', 'info');
    console.log('Sugestão de correção:', fixes[type]);
}

function blockFile(filename) {
    showNotification(`Arquivo ${filename} bloqueado com sucesso.`, 'success');
}

// =================== AMEAÇAS ATIVAS ===================
function initializeAttackAlert() {
    // Simular detecção de ataque aleatório
    const shouldShowAttack = Math.random() > 0.5;
    
    if (shouldShowAttack) {
        setTimeout(() => {
            document.getElementById('attackAlert').style.display = 'flex';
        }, 3000);
    }
}

function showThreatTab() {
    // Navegar para a aba de ameaças
    const threatBtn = document.querySelector('[data-tab="threats"]');
    threatBtn.click();
}

function traceAttacker() {
    showNotification('Rastreando origem do atacante...', 'info');
    
    // Simular rastreamento
    setTimeout(() => {
        const locations = [
            'Amsterdã, Holanda (Provedor: DigitalOcean)',
            'Singapura (Provedor: AWS)',
            'São Paulo, Brasil (Provedor: Locaweb)',
            'Moscou, Rússia (Provedor: Selectel)'
        ];
        
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        document.getElementById('attackerLocation').textContent = randomLocation;
        
        showNotification(`Atacante rastreado: ${randomLocation}`, 'warning');
    }, 2000);
}

function selectCountermeasure(measure) {
    const cards = document.querySelectorAll('.measure-card');
    cards.forEach(card => card.classList.remove('selected'));
    
    event.currentTarget.classList.add('selected');
    showNotification(`Contramedida selecionada: ${measure}`, 'info');
}

function initiateCounterAttack() {
    showNotification('Preparando contramedidas... Selecione uma opção acima.', 'info');
}

function launchCounterAttack() {
    const duration = document.getElementById('attackDuration').value;
    const intensity = document.getElementById('attackIntensity').value;
    const stealth = document.getElementById('stealthMode').checked;
    const legal = document.getElementById('legalApproval').checked;
    
    if (!legal) {
        showNotification('ERRO: Aprovação legal necessária!', 'danger');
        return;
    }
    
    showNotification(`Iniciando contra-ataque... Duração: ${duration}min, Intensidade: ${intensity}/10`, 'warning');
    
    // Simular progresso do contra-ataque
    let progress = 0;
    const interval = setInterval(() => {
        progress += 10;
        
        if (progress >= 100) {
            clearInterval(interval);
            
            // Simular resultado
            const success = Math.random() > 0.3;
            if (success) {
                showNotification('✅ Contra-ataque bem-sucedido! Atacante neutralizado.', 'success');
                document.getElementById('attackAlert').style.display = 'none';
            } else {
                showNotification('⚠️ Contra-ataque parcialmente efetivo. Atacante ainda ativo.', 'warning');
            }
        }
    }, 500);
}

function copyIp(ip) {
    navigator.clipboard.writeText(ip).then(() => {
        showNotification(`IP ${ip} copiado para a área de transferência.`, 'info');
    });
}

// =================== MENU E NAVEGAÇÃO ===================
function initializeMenu() {
    const menuButtons = document.querySelectorAll('.menu-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Títulos e descrições das abas
    const tabInfo = {
        dashboard: {
            title: 'Dashboard do Sistema',
            description: 'Monitoramento em tempo real do ambiente corporativo'
        },
        logs: {
            title: 'Logs do Sistema',
            description: 'Registro de atividades de arquivos e operações'
        },
        security: {
            title: 'Análise de Segurança',
            description: 'Detecção de ameaças e vulnerabilidades'
        },
        threats: {
            title: 'Ameaças Ativas',
            description: 'Monitoramento e resposta a ataques em tempo real'
        },
        network: {
            title: 'Monitor de Rede',
            description: 'Visualização de tráfego e dispositivos de rede'
        },
        countermeasures: {
            title: 'Contramedidas',
            description: 'Configuração de sistemas defensivos'
        },
        settings: {
            title: 'Configurações do Sistema',
            description: 'Configurações gerais de segurança e administração'
        },
        reports: {
            title: 'Relatórios',
            description: 'Relatórios de segurança e auditoria'
        }
    };
    
    menuButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remover classe ativa de todos os botões e abas
            menuButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(tab => tab.classList.remove('active'));
            
            // Adicionar classe ativa ao botão e aba clicados
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
            
            // Atualizar título e descrição
            document.getElementById('currentTabTitle').textContent = tabInfo[tabId].title;
            document.getElementById('currentTabDescription').textContent = tabInfo[tabId].description;
        });
    });
    
    // Configurar botão de atualização
    document.getElementById('refreshBtn').addEventListener('click', function() {
        showNotification('Atualizando dados do sistema...', 'info');
        
        // Simular atualização
        setTimeout(() => {
            showNotification('Dados atualizados com sucesso!', 'success');
        }, 1000);
    });
    
    // Configurar botão de logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('Tem certeza que deseja sair do sistema?')) {
            showNotification('Saindo do sistema...', 'info');
            
            setTimeout(() => {
                alert('Sessão encerrada com sucesso.');
                // Em um sistema real, aqui redirecionaria para a página de login
            }, 1500);
        }
    });
}

// =================== SIMULAÇÃO DE ATAQUES ===================
function simulateRandomAttacks() {
    // Simular ataques aleatórios a cada 30-60 segundos
    setInterval(() => {
        if (Math.random() > 0.7) {
            const attackTypes = [
                'DDoS - Flood SYN',
                'Brute Force SSH',
                'SQL Injection Attempt',
                'Malware Distribution'
            ];
            
            const randomType = attackTypes[Math.floor(Math.random() * attackTypes.length)];
            const randomIp = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
            
            // Atualizar alerta de ataque
            document.getElementById('attackType').textContent = randomType;
            document.getElementById('attackerIp').textContent = randomIp;
            
            // Mostrar alerta se não estiver visível
            if (document.getElementById('attackAlert').style.display === 'none') {
                document.getElementById('attackAlert').style.display = 'flex';
                
                // Atualizar notificações
                const threatCount = document.getElementById('threatNotifications');
                threatCount.textContent = parseInt(threatCount.textContent) + 1;
                
                showNotification(`Novo ataque detectado: ${randomType}`, 'danger');
            }
        }
    }, 30000 + Math.random() * 30000);
}

// =================== UTILITÁRIOS ===================
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Ícone baseado no tipo
    const icons = {
        info: 'fas fa-info-circle',
        success: 'fas fa-check-circle',
        warning: 'fas fa-exclamation-triangle',
        danger: 'fas fa-radiation'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    // Estilo da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'info' ? 'rgba(59, 130, 246, 0.9)' : 
                    type === 'success' ? 'rgba(16, 185, 129, 0.9)' : 
                    type === 'warning' ? 'rgba(245, 158, 11, 0.9)' : 'rgba(239, 68, 68, 0.9)'};
        color: white;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        max-width: 400px;
    `;
    
    // Adicionar ao documento
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.remove();
    }, 3000);
    
    // Adicionar estilos de animação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// =================== INICIALIZAÇÃO DE COMPONENTES ADICIONAIS ===================
// Sliders de controle
document.getElementById('attackDuration').addEventListener('input', function() {
    document.getElementById('durationValue').textContent = `${this.value} min`;
});

document.getElementById('attackIntensity').addEventListener('input', function() {
    document.getElementById('intensityValue').textContent = `${this.value}/10`;
});

// Inicializar com filtro "Todos" ativo nos logs
setTimeout(() => {
    document.querySelector('[onclick="filterLogs(\'all\')"]').click();
}, 100);