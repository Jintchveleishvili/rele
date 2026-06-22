let isTripped = false;

const logs = document.getElementById('logs');
const faultSpark = document.getElementById('faultSpark');
const currentVal = document.getElementById('currentVal');
const voltageVal = document.getElementById('voltageVal');
const preFaultCurrentVal = document.getElementById('preFaultCurrentVal');
const modeVal = document.getElementById('modeVal');
const activeProtection = document.getElementById('activeProtection');
const faultCurrentVal = document.getElementById('faultCurrentVal');
const tripTimeVal = document.getElementById('tripTimeVal');

const elements = {
    t1: document.getElementById('node-t1'),
    t2: document.getElementById('node-t2'),
    trans1: document.getElementById('node-trans1'),
    trans2: document.getElementById('node-trans2'),
    userA: document.getElementById('node-userA'),
    userB: document.getElementById('node-userB'),
    userC: document.getElementById('node-userC'),
    userD: document.getElementById('node-userD'),
    statusA: document.getElementById('statusA'),
    statusB: document.getElementById('statusB'),
    statusC: document.getElementById('statusC'),
    statusD: document.getElementById('statusD'),
    lineT1: document.getElementById('line-t1'),
    lineT2: document.getElementById('line-t2'),
    lineA: document.getElementById('line-userA'),
    lineB: document.getElementById('line-userB'),
    lineC: document.getElementById('line-userC'),
    lineD: document.getElementById('line-userD')
};

function addLog(message, type = 'info') {
    const time = new Date().toLocaleTimeString();
    const entry = document.createElement('div');
    entry.className = `log-entry log-${type}`;
    entry.innerHTML = `<code>[${time}] ${message}</code>`;
    logs.appendChild(entry);
    logs.scrollTop = logs.scrollHeight;
}

function clearLogs() {
    logs.innerHTML = `<div class="log-entry log-success">[სისტემა] SEL ტერმინალების მოვლენათა არქივი გასუფთავდა (Log Cleared).</div>`;
}

function triggerSubFault(faultType, relayModel, target) {
    if (isTripped && (target === 'AT1' || target === 'AT2' || target === 'T1' || target === 'T2')) {
        addLog("სისტემა ბლოკირებულია ავარიული გამორთვის გამო! შეასრულეთ აღდგენა (Reset Target).", 'warn');
        return;
    }

    let faultCurrent = 0;
    let gridVoltage = 220.0; 
    let tripTime = 0.0;
    let desc = "";
    
    let protectionFunction = "";
    let protectionStage = "";
    let zeroSequenceCurrentStr = ""; 
    let specificPreFaultCurrent = "910 A"; // დეფოლტური ჯამური დატვირთვა

    switch(faultType) {
        case 'diff_at1':
            specificPreFaultCurrent = "500 A"; // AT-1-ის ნომინალური გავლითი დენი ავარიამდე
            faultCurrent = Math.floor(Math.random() * 500) + 5400;
            gridVoltage = 40.0; 
            tripTime = 0.01;
            protectionFunction = "ავტოტრანსფორმატორის დიფერენციალური დაცვა (ANSI 87AT)";
            protectionStage = "I საფეხური (მყისიერი გამორთვა)";
            desc = "ავტოტრანსფორმატორ AT-1-ის 220კვ გრაგნილში დაფიქსირდა შიდა მოკლე შერთვა.";
            elements.lineT1.className = 'line fault';
            faultSpark.style.left = "260px"; faultSpark.style.top = "90px";
            break;

        case 'diff_t1':
            specificPreFaultCurrent = "180 A"; // T-1 ტრანსფორმატორის ავარიამდელი დატვირთვა
            faultCurrent = Math.floor(Math.random() * 400) + 4200;
            gridVoltage = 75.0;
            tripTime = 0.015;
            protectionFunction = "ტრანსფორმატორის დიფერენციალური დაცვა (ANSI 87T)";
            protectionStage = "I საფეხური (მყისიერი გამორთვა)";
            desc = "110კვ/10კვ ძალოვანი ტრანსფორმატორი T-1-ის შიდა მოკლე შერთვა გრაგნილებში.";
            elements.lineT1.className = 'line fault';
            faultSpark.style.left = "380px"; faultSpark.style.top = "90px";
            break;

        case 'distance_a':
            specificPreFaultCurrent = "320 A"; // ეგხ "მაგისტრალი ა"-ს მიერ მოხმარებული დენი
            faultCurrent = Math.floor(Math.random() * 300) + 2200;
            gridVoltage = 150.0;
            tripTime = 0.35; 
            protectionFunction = "დისტანციური დაცვა (ANSI 21)";
            protectionStage = "II ზონა (დროის დაყოვნებით T2)";
            desc = "110 კვ ეგხ 'მაგისტრალი ა'-ზე დაფიქსირდა ფაზებსშორისი მოკლე შერთვა.";
            elements.lineA.className = 'line fault';
            faultSpark.style.left = "550px"; faultSpark.style.top = "110px";
            break;

        case 'overcurrent_b':
            specificPreFaultCurrent = "180 A"; // ქალაქის ფიდერის ნომინალური დენი
            faultCurrent = Math.floor(Math.random() * 150) + 1150;
            gridVoltage = 200.0;
            tripTime = 1.40;
            protectionFunction = "მაქსიმალური დენური დაცვა (ANSI 51)";
            protectionStage = "II საფეხური (დროდაყოვნებული მახასიათებელი)";
            desc = "გამომავალ 10კვ საქალაქო ფიდერზე დაფიქსირდა მყარი ზედმეტი დატვირთვა.";
            elements.lineB.className = 'line fault';
            faultSpark.style.left = "550px"; faultSpark.style.top = "190px";
            break;

        case 'diff_t2':
            specificPreFaultCurrent = "410 A"; // T-2 ტრანსფორმატორის ჯამური ავარიამდელი დატვირთვა (ქარხანა+ძრავი)
            faultCurrent = Math.floor(Math.random() * 400) + 4100;
            gridVoltage = 80.0;
            tripTime = 0.015;
            protectionFunction = "ტრანსფორმატორის დიფერენციალური დაცვა (ANSI 87T)";
            protectionStage = "I საფეხური (მყისიერი გამორთვა)";
            desc = "110კვ/35კვ ტრანსფორმატორი T-2-ის შიდა ფაზებსშორისი ავარია ავზში.";
            elements.lineT2.className = 'line fault';
            faultSpark.style.left = "380px"; faultSpark.style.top = "420px";
            break;

        case 'distance_c':
            specificPreFaultCurrent = "240 A"; // ქარხნის ხაზის ნომინალური მოხმარება
            faultCurrent = Math.floor(Math.random() * 400) + 3800;
            gridVoltage = 95.0;
            tripTime = 0.02; 
            protectionFunction = "დისტანციური დაცვა (ANSI 21)";
            protectionStage = "I ზონა (მყისიერი გამორთვა დაყოვნების გარეშე)";
            desc = "35 კვ ქარხნის მკვებავ ხაზზე მოხდა სამფაზა სიმეტრიული მ.შ.";
            elements.lineC.className = 'line fault';
            faultSpark.style.left = "550px"; faultSpark.style.top = "340px";
            break;

        case 'motor_overload':
            specificPreFaultCurrent = "170 A"; // მძლავრი ასინქრონული ძრავის ნომინალური დენი
            faultCurrent = 750;
            gridVoltage = 216.0;
            tripTime = 4.50; 
            protectionFunction = "თერმული გადატვირთვის დაცვა (ANSI 49)";
            protectionStage = "სითბური მოდელის გადახურების ზღვარი (Thermal Trip)";
            desc = "6 კვ მძლავრი ასინქრონული ძრავის როტორი გაიჭედა მუშაობის რეჟიმში.";
            elements.lineD.className = 'line fault';
            faultSpark.style.left = "550px"; faultSpark.style.top = "420px";
            break;

        case 'ground_b':
            specificPreFaultCurrent = "180 A"; // ქალაქის ფიდერის ნომინალური დენი შერთვამდე
            faultCurrent = Math.floor(Math.random() * 40) + 480; 
            let calculated3I0 = faultCurrent; 
            gridVoltage = 130.0; 
            tripTime = 0.60;
            protectionFunction = "ნულოვანი მიმდევრობის მაქსიმალური დენური დაცვა (ANSI 51N)";
            protectionStage = "I საფეხური (მიწაზე შერთვის ფიქსაცია)";
            zeroSequenceCurrentStr = ` | ფიქსირებული 3I0 = ${calculated3I0} A`;
            desc = "10 კვ ქალაქის ფიდერზე დაფიქსირდა ერთფაზა მიწაზე შერთვა.";
            elements.lineB.className = 'line fault';
            faultSpark.style.left = "550px"; faultSpark.style.top = "190px";
            break;
    }

    // SCADA პანელზე გამოგვაქვს კონკრეტული დაზიანებული ზონის რეალური ავარიამდელი დენი
    preFaultCurrentVal.innerText = specificPreFaultCurrent;

    faultSpark.style.display = 'block';
    currentVal.innerText = `${faultCurrent} A`;
    voltageVal.innerText = `${gridVoltage} კვ`;
    faultCurrentVal.innerText = `${faultCurrent} A`;
    modeVal.innerText = "ავარიული რეჟიმი";
    modeVal.style.color = "var(--danger)";
    activeProtection.innerText = relayModel;

    addLog(`🚨 [SEL-START] ტერმინალმა გააქტიურა სიგნალი: PICKUP. ${desc}`, 'warn');
    addLog(`🔍 [დიაგნოსტიკა] მოქმედი ფუნქცია: ${protectionFunction} -> ${protectionStage}${zeroSequenceCurrentStr}.`, 'info');

    setTimeout(() => {
        executeSubTrip(tripTime, relayModel, faultCurrent, target, protectionFunction, protectionStage, zeroSequenceCurrentStr);
    }, tripTime * 1000);
}

function executeSubTrip(time, relay, finalCurrent, target, activatedFunc, activatedStage, zeroSeqStr) {
    faultSpark.style.display = 'none';
    
    addLog(`⚡ [LOG-EVENT] ტერმინალი: ${relay} | დაცვა: ${activatedFunc} | საფეხური: ${activatedStage}${zeroSeqStr}`, 'danger');

    if (target === 'AT1') {
        isTripped = true;
        elements.lineT1.className = 'line tripped';
        elements.lineA.className = 'line tripped';
        elements.lineB.className = 'line tripped';
        elements.t1.style.borderColor = "var(--danger)";
        elements.trans1.style.borderColor = "var(--danger)";
        elements.statusA.innerText = "გათიშულია (Trip)"; elements.statusA.style.color = "var(--danger)";
        elements.statusB.innerText = "გათიშულია (Trip)"; elements.statusB.style.color = "var(--danger)";
        addLog(`🛡️ [TRIP OUT] ავტოტრანსფორმატორის დაცვამ გამორთო AT-1 სექცია მყისიერად. სიჩქარე: ${time} წმ.`, 'success');
    }
    else if (target === 'T1') {
        isTripped = true;
        elements.lineA.className = 'line tripped';
        elements.lineB.className = 'line tripped';
        elements.trans1.style.borderColor = "var(--danger)";
        elements.statusA.innerText = "გათიშულია (Trip)"; elements.statusA.style.color = "var(--danger)";
        elements.statusB.innerText = "გათიშულია (Trip)"; elements.statusB.style.color = "var(--danger)";
        addLog(`🛡️ [TRIP OUT] **${relay}**-მა აღმოფხვრა ტრანსფორმატორის შიდა დეფექტი T-1 ამომრთველების მყისიერი გამორთვით. სიჩქარე: ${time} წმ.`, 'success');
    }
    else if (target === 'T2') {
        isTripped = true;
        elements.lineC.className = 'line tripped';
        elements.lineD.className = 'line tripped';
        elements.trans2.style.borderColor = "var(--danger)";
        elements.statusC.innerText = "გათიშულია (Trip)"; elements.statusC.style.color = "var(--danger)";
        elements.statusD.innerText = "გათიშულია (Trip)"; elements.statusD.style.color = "var(--danger)";
        addLog(`🛡️ [TRIP OUT] **${relay}**-მა მოახდინა T-2 ტრანსფორმატორის სექციის სელექციური მყისიერი გამორთვა. სიჩქარე: ${time} წმ.`, 'success');
    }
    else if (target === 'AT2') {
        isTripped = true;
        elements.lineT2.className = 'line tripped';
        elements.lineC.className = 'line tripped';
        elements.lineD.className = 'line tripped';
        elements.t2.style.borderColor = "var(--danger)";
        elements.trans2.style.borderColor = "var(--danger)";
        elements.statusC.innerText = "გათიშულია (Trip)"; elements.statusC.style.color = "var(--danger)";
        elements.statusD.innerText = "გათიშულია (Trip)"; elements.statusD.style.color = "var(--danger)";
        addLog(`🛡️ [TRIP OUT] გამორთულია AT-2 სექცია სალტეების სრული ბლოკირებით. სიჩქარე: ${time} წმ.`, 'success');
    } 
    else {
        elements['line' + target].className = 'line tripped';
        elements['status' + target].innerText = "გათიშულია [TRIP]";
        elements['status' + target].style.color = "var(--danger)";
        elements['user' + target].style.borderColor = "var(--danger)";
        addLog(`🛡️ [TRIP CLEAR] სელექციურმა რელემ **${relay}** წარმატებით განახორციელა ხაზის ამომრთველის გამორთვა. დრო: ${time} წმ.`, 'success');
    }

    currentVal.innerText = isTripped ? "450 A" : "910 A";
    voltageVal.innerText = "220.0 კვ"; 
    modeVal.innerText = "სელექციური გათიშვა";
    modeVal.style.color = "var(--warning)";
    tripTimeVal.innerText = `${time} წმ`;
}

function resetSystem() {
    isTripped = false;
    faultSpark.style.display = 'none';
    
    Object.keys(elements).forEach(key => {
        if (elements[key].className && elements[key].className.includes('line')) {
            elements[key].className = 'line active';
        } else if (elements[key].style) {
            elements[key].style.borderColor = "#45475a";
        }
    });

    ['statusA', 'statusB', 'statusC', 'statusD'].forEach(k => {
        document.getElementById(k).innerText = "ჩართულია";
        document.getElementById(k).style.color = "var(--success)";
    });

    currentVal.innerText = "910 A";
    voltageVal.innerText = "220.0 კვ"; 
    preFaultCurrentVal.innerText = "-"; 
    faultCurrentVal.innerText = "0 A";
    tripTimeVal.innerText = "0.00 წმ";
    modeVal.innerText = "ნორმალური რეჟიმი";
    modeVal.style.color = "var(--success)";
    activeProtection.innerText = "-";

    addLog("🔁 [SEL-RESET] განხორციელდა Target Reset (სამიზნეების ჩამოყრა). ავტოტრანსფორმატორებისა და ტრანსფორმატორების SEL დაცვები საწყის რეჟიმშია.", 'info');
}