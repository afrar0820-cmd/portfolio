/**
 * Interactive Terminal shell commands parser - Affrarudeen Portfolio
 * Tech Stack: jQuery
 */

$(document).ready(function () {
    const $terminalInput = $('#terminal-input');
    const $terminalScreen = $('#terminal-screen');
    const $terminalSection = $('#terminal-section');
    const $toggleTerminalBtn = $('#toggle-terminal-btn');
    const $closeTerminal = $('#close-terminal');

    // Toggle Terminal UI
    $toggleTerminalBtn.on('click', function () {
        $terminalSection.slideToggle(300, function () {
            if ($terminalSection.is(':visible')) {
                $('html, body').animate({
                    scrollTop: $terminalSection.offset().top - 80
                }, 400);
                $terminalInput.focus();
            }
        });
    });

    $closeTerminal.on('click', function () {
        $terminalSection.slideUp(300);
    });

    // Auto-focus input when clicking inside the terminal body
    $terminalScreen.on('click', function () {
        $terminalInput.focus();
    });

    // Command parser on enter keypress
    $terminalInput.on('keypress', function (e) {
        if (e.which === 13) { // Enter key
            const commandLine = $(this).val().trim();
            $(this).val(''); // Clear input

            if (commandLine) {
                processCommand(commandLine);
            }
        }
    });

    function printLine(text, styleClass = '') {
        const $line = $('<div></div>')
            .addClass('boot-line')
            .addClass(styleClass)
            .html(text);
        $terminalScreen.append($line);
        $terminalScreen.scrollTop($terminalScreen[0].scrollHeight);
    }

    function processCommand(cmdLine) {
        // Echo input command
        printLine(`visitor@affrarudeen-portfolio:~$ <span class="text-white">${cmdLine}</span>`);

        const args = cmdLine.split(' ');
        const baseCmd = args[0].toLowerCase();

        switch (baseCmd) {
            case 'help':
                printLine('Available security commands:', 'text-glow-cyan');
                printLine('  <span class="text-glow-green">about</span>     - View profile metadata and credentials.');
                printLine('  <span class="text-glow-green">skills</span>    - Audit developer capabilities & expertise levels.');
                printLine('  <span class="text-glow-green">projects</span>  - List decrypted classified repositories.');
                printLine('  <span class="text-glow-green">scan</span>      - Scan visitor connection metrics & security logs.');
                printLine('  <span class="text-glow-green">clear</span>     - Purge console terminal history buffer.');
                break;

            case 'about':
                printLine('[IDENTITY PROJECTION DATA]', 'text-glow-cyan');
                printLine('----------------------------------------------------');
                printLine('<span class="text-glow-green">Name:</span> Affrarudeen');
                printLine('<span class="text-glow-green">Degree:</span> BCA (Bachelor of Computer Applications)');
                printLine('<span class="text-glow-green">College:</span> TBML College, Porayar');
                printLine('<span class="text-glow-green">Designation:</span> Cybersecurity Trainer at Livewire');
                printLine('<span class="text-glow-green">Mission:</span> Mentoring trainees in Ethical Hacking & network defense operations, and implementing secure full-stack Node.js/MERN architectures.');
                printLine('----------------------------------------------------');
                break;

            case 'skills':
                printLine('[CAPABILITIES PROFILE AUDIT]', 'text-glow-cyan');
                printLine('----------------------------------------------------');
                printLine('<span class="text-glow-green">ETHICAL HACKING:</span>  [========= ] 90% (Vulnerability Assmt, Nmap, Wireshark, Sandbox CTFs)');
                printLine('<span class="text-glow-green">MERN FULL STACK:</span>  [========= ] 92% (React.js, Node.js, Express, MongoDB, secure API design)');
                printLine('<span class="text-glow-green">AI & AUTOMATION:</span>  [========  ] 80% (Python scripting, anomaly-based heuristic threat detection)');
                printLine('----------------------------------------------------');
                break;

            case 'projects':
                printLine('[CLASSIFIED REPOSITORIES FILE SYSTEMS]', 'text-glow-cyan');
                printLine('----------------------------------------------------');
                printLine('1. <span class="text-glow-cyan">Security Lab Manager</span> - MERN full-stack dashboard configuring docker sandbox testers.');
                printLine('2. <span class="text-glow-green">AI-NIDS Threat Tracker</span> - Python intrusion detection tool mapping PCAP anomalies.');
                printLine('3. <span class="text-glow-cyan">JWT Hardening Engine</span> - Cryptographic middleware for secure signature auditing.');
                printLine('Type <span class="text-glow-amber">decrypt 1</span>, <span class="text-glow-amber">decrypt 2</span>, or <span class="text-glow-amber">decrypt 3</span> to inspect complete specifications.');
                printLine('----------------------------------------------------');
                break;

            case 'decrypt':
                const id = args[1];
                if (id === '1') {
                    printLine('DECRYPTING REPOSITORY [1]...', 'text-glow-amber');
                    printLine('<span class="text-glow-cyan">Project:</span> Security Lab Manager (MERN)');
                    printLine('<span class="text-glow-green">Audit status:</span> Mitigated JWT session tampering, SQL/NoSQL injection prevention, rate-limit implementation. Runs isolated container configurations for secure sandbox pen-testing labs.');
                } else if (id === '2') {
                    printLine('DECRYPTING REPOSITORY [2]...', 'text-glow-amber');
                    printLine('<span class="text-glow-green">Project:</span> AI-NIDS Threat Tracker (Python / ML)');
                    printLine('<span class="text-glow-green">Audit status:</span> Neural node modeling that scans network flow streams for DOS threat profiles, blocking hostile clients automatically.');
                } else if (id === '3') {
                    printLine('DECRYPTING REPOSITORY [3]...', 'text-glow-amber');
                    printLine('<span class="text-glow-cyan">Project:</span> JWT Hardening Engine (JavaScript / Node)');
                    printLine('<span class="text-glow-green">Audit status:</span> Checks key size signatures, intercepts bad authentication attempts, audits cookies configurations for production server hosts.');
                } else {
                    printLine('ERROR: Invalid repository ID. Usage: decrypt [1-3]', 'text-glow-red');
                }
                break;

            case 'scan':
                printLine('Scanning visitor connection handshake...', 'text-glow-amber');
                const userAgent = navigator.userAgent;
                const mockLatency = Math.floor(Math.random() * 80) + 20;
                setTimeout(() => {
                    printLine(`  Visitor agent identified: ${userAgent.substring(0, 50)}...`);
                    printLine(`  Gateway Node Latency: ${mockLatency}ms`);
                    printLine('  Proxy Bypass Filter: None Detected');
                    printLine('  Threat Signature Database Check: <span class="text-glow-green">CLEAN</span>');
                    printLine('  Diagnostic Verdict: Connection approved. Sandbox access granted.', 'text-glow-green');
                }, 400);
                break;

            case 'clear':
                $terminalScreen.html('');
                break;

            default:
                printLine(`ERROR: Command '<span class="text-glow-red">${baseCmd}</span>' not recognized. Type 'help' to review directory of tools.`, 'text-glow-amber');
                break;
        }
    }
});
