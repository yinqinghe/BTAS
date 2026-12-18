// ==UserScript==
// @name         BTAS
// @namespace    https://github.com/yinqinghe/BTAS
// @homepageURL  https://github.com/yinqinghe/BTAS
// @version      5.2.2
// @description  Blue Team Auxiliary Script
// @author       Barry, Jack, Xingyu, Mike
// @license      Apache-2.0
// @updateURL    http://proxy.mike.dpdns.org/yinqinghe/BTAS/refs/heads/main/BTAS.js
// @downloadURL  http://proxy.mike.dpdns.org/yinqinghe/BTAS/refs/heads/main/BTAS.js
// @match        https://login.microsoftonline.com/*
// @match        https://security.microsoft.com/*
// @include      https://caas*.com/*
// @include      https://mss*mss.com/*
// @include      https://mss.*.com/*
// @icon         https://avatars.githubusercontent.com/u/42169240?v=4
// @require      https://code.jquery.com/jquery-3.6.4.min.js
// @require      https://cdn.jsdelivr.net/npm/clipboard@2.0.11/dist/clipboard.min.js
// @require      https://unpkg.com/@popperjs/core@2/dist/umd/popper.min.js
// @require      https://unpkg.com/tippy.js@6/dist/tippy-bundle.umd.js
// @require      https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.0.6/purify.min.js
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      raw.githubusercontent.com
// @connect      myqcloud.com
// @connect      172.18.4.200
// @run-at       document-idle
// @grant        GM_addStyle
// ==/UserScript==

var $ = window.jQuery;
const cachedMappingContent = GM_getValue('cachedMappingContent', null);
const summary = $('#summary-val').text().trim();

/**
 * This function creates and displays a flag using AJS.flag function
 * @param {string} type - The type of flag, can be one of the following: "success", "info", "warning", "error"
 * @param {string} title - The title of the flag
 * @param {string} body - The body of the flag
 * @param {string} close - The close of flag, can be one of the following: "auto", "manual", "never"
 */
function security_microsoft() {
    var queryString = window.location.search;
    var urlParams = new URLSearchParams(queryString);
    var current_domain = urlParams.get('current');
    var customers = {};
    const cachedWebsiteContent = GM_getValue('cachedWebsiteContent', null);
    console.log(cachedWebsiteContent);
    cachedWebsiteContent.forEach((item, index) => {
        if (item && item['category'] == 'mde' && item['url']) {
            customers[item['name']] = item['url'];
        }
    });
    var customer = customers[current_domain];
    if (customer) {
        console.log('account11', customer);
    } else {
        customer = current_domain;
    }
    if (current_domain == 'none') {
        let urls = localStorage.getItem('urls').toString().split(',');
        for (var i = 0; i < urls.length; i++) {
            if (i == 0) {
                window.location.href = urls[i];
            } else {
                GM_openInTab(urls[i], {
                    active: false, // 设置为 false，以在后台打开，不激活新标签页
                    insert: true // 设置为 true，将新标签页插入到当前标签页之后
                });
            }
        }
        localStorage.removeItem('urls');
    }
    setTimeout(() => {
        document.getElementById('O365_MainLink_Me').click();
        console.log('account1');
    }, 9000);
    setTimeout(() => {
        var account = document.getElementById('mectrl_currentAccount_secondary').textContent;
        console.log(account, customer);
        if (
            !account.includes(customer) &&
            !customer.includes(account.split('@')[1].split('.')[0]) &&
            current_domain != 'none'
        ) {
            let urls = [];
            urlParams.forEach(function (value, key) {
                if (key.includes('url')) {
                    urls.push(value);
                }
            });
            localStorage.setItem('urls', urls);
            document.getElementById('mectrl_body_signOut').click();
        } else {
            urlParams.forEach(function (value, key) {
                if (key.includes('url')) {
                    GM_openInTab(value, {
                        active: false, // 设置为 false，以在后台打开，不激活新标签页
                        insert: true // 设置为 true，将新标签页插入到当前标签页之后
                    });
                }
            });
            window.close();
        }
    }, 9900);
}

function switch_user_microsoft() {
    console.log('login.microsoft', $('#idDiv_SAOTCC_Title').text().trim());
    if (
        $('#login_workload_logo_text').text().trim() == '您已注销帐户' ||
        $('#login_workload_logo_text').text().trim() == 'You signed out of your account'
    ) {
        window.location.href = 'https://security.microsoft.com/homepage?&current=none';
    }
    if (
        (document.title == '登录到您的帐户' && $('#idDiv_SAOTCC_Title').text().trim() != '输入验证码') ||
        (document.title == 'Sign in to your account' && $('#idDiv_SAOTCC_Title').textContent.trim() != 'Enter code')
    ) {
        setTimeout(() => {
            var inputElement = document.querySelectorAll('.form-control')[0];
            inputElement.addEventListener('input', function (event) {
                var inputValue = inputElement.value;
                if (inputValue.includes('@')) {
                    $('#idSIButton9').click();
                    setTimeout(() => {
                        $('#idSIButton9').click();
                    }, 1500);
                }
            });
        }, 1600);
    } else {
        setTimeout(() => {
            var inputElement = document.querySelectorAll('.form-control')[0];
            inputElement.addEventListener('keyup', function (event) {
                var inputValue = inputElement.value;
                console.log(inputValue); // 打印当输入框的内容在元素失去焦点时的值
                if (inputValue.length == 6) {
                    $('#idSubmit_SAOTCC_Continue').click();
                }
            });
        }, 800);
    }
}

function addCss() {
    const ss = $(`
	    <style> 
            .red_highlight{
                color:red;
                font-weight: bold;
            }
            .black_highlight{
                color:black;
                font-weight: bold;
            }
            .aui-dropdown2{
                max-width: 550px !important;
            }
            .aui-dropdown2 .aui-dropdown2-checkbox, .aui-dropdown2 .aui-dropdown2-radio, .aui-dropdown2 .aui-icon-container {
                padding-top: 10px;
                padding-left: 35px;
            }
            #reply{
                column-count: 2;
            }
            .aui-flag{
                  border: 4px solid rgb(222,184,135) ;
            }
            .fix-button{
                background-color: rgb(222,184,135);
                color:white;
				z-index: 100;
                margin-right: 12px;
			}
         
	    </style>
	    `);
    $('head').append(ss);

    function hideAllFlag() {
        $('.aui-flag').toggle();
    }
    function CollapsedAll() {
        const ids = ['field-customfield_10308', 'field-customfield_10219', 'field-customfield_10216'];
        const hasExpanded = ids.some((id) => {
            const el = document.getElementById(id);
            return el && el.classList.contains('expanded');
        });
        console.log('===hit');

        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) {
                console.warn(`未找到元素：${id}`);
                return;
            }

            const twixi = el.querySelector('.twixi');
            if (!twixi) {
                console.warn(`${id} 未找到 .twixi`);
                return;
            }

            if (hasExpanded) {
                // 如果有展开的 → 全部收起
                if (el.classList.contains('expanded')) {
                    twixi.click();
                }
            } else {
                // 如果全部是收起的 → 全部展开
                if (!el.classList.contains('expanded')) {
                    twixi.click();
                }
            }
        });
        const btns = [
            'button[aria-label="Description"]',
            'button[aria-label="Attachments"]',
            'button[aria-label="Activity"]'
        ];
        const hasExpanded_btns = btns.some((selector) => {
            const el = document.querySelector(selector);
            return el && el.getAttribute('aria-expanded') === 'true';
        });

        btns.forEach((btn) => {
            const el = document.querySelector(btn);
            if (!el) return;
            const expanded = el.getAttribute('aria-expanded') === 'true';
            if (hasExpanded_btns) {
                // 如果存在展开的 → 全部收起
                if (expanded) {
                    el.click();
                }
            } else {
                // 如果全部收起 → 全部展开
                if (!expanded) {
                    el.click();
                }
            }
        });
    }
    const notice = $('<div>')
        .attr('id', 'hide-reminder')
        .addClass('aui-button toolbar-trigger  fix-button aui-button-primary')
        .append($('<span>').addClass('trigger-label').text('NOTICE'))
        .click(hideAllFlag);
    const collapsed = $('<div>')
        .attr('id', 'hide-reminder')
        .addClass('aui-button toolbar-trigger  fix-button aui-button-primary')
        .append($('<span>').addClass('trigger-label').text('Collapsed'))
        .click(CollapsedAll);
    const checkExist = setInterval(function () {
        const targetDiv = document.getElementById('aui-flag-container');
        const toolbar = $('.aui-header-secondary');
        toolbar.prepend(collapsed);

        if (targetDiv) {
            toolbar.prepend(notice);
            clearInterval(checkExist); // 停止检查
        }
    }, 100); // 每100毫秒检查一次
}

function aggregateDescription(alertInfo, prefix) {
    // 判断值是否为空/无效
    const isEmptyValue = (v) => v === undefined || v === null || v === 'None' || v === 'N/A' || v === '';
    const alertDescriptions = [];
    if (alertInfo.length <= 1) {
        const info = alertInfo[0];
        let desc = prefix;
        Object.entries(info).forEach(([index, value]) => {
            if (value !== undefined) {
                desc += `${index}: ${value}\n`;
            }
        });
        alertDescriptions.push(desc);
    } else {
        // 多条，聚合处理
        const allKeys = Object.keys(alertInfo[0]);
        const commonFields = {};
        const diffKeys = [];
        for (const key of allKeys) {
            const values = alertInfo.map((a) => a[key]);
            const normalizeArray = (arr) => [...arr].sort().join('||');
            const allSame = values.every((v) => {
                if (Array.isArray(v) && Array.isArray(values[0])) {
                    return normalizeArray(v) === normalizeArray(values[0]);
                }
                return v === values[0];
            });
            if (isEmptyValue(values[0])) {
                continue;
            }
            if (allSame) {
                commonFields[key] = values[0];
            } else {
                diffKeys.push(key);
            }
        }
        let desc = prefix;
        Object.entries(commonFields).forEach(([key, value]) => {
            desc += `${key}: ${value}\n`;
        });
        if (diffKeys.length > 0) {
            const skipDedupeKeys = new Set(['datetime', 'srcip', 'created']);

            // 按非时间字段分组
            const groupMap = new Map();
            for (const info of alertInfo) {
                const key = diffKeys
                    .filter((k) => !skipDedupeKeys.has(k))
                    .filter((k) => info[k] !== undefined && info[k] !== 'N/A')
                    .map((k) => `${k}=${info[k]}`)
                    .join(', ');
                if (!groupMap.has(key)) groupMap.set(key, []);
                const isDuplicate = groupMap
                    .get(key)
                    .some((existing) => JSON.stringify(existing) === JSON.stringify(info));
                if (!isDuplicate) groupMap.get(key).push(info);
            }

            // 渲染每组
            for (const [, rows] of groupMap) {
                if (rows.length === 1) {
                    // 单行，正常展示
                    const parts = diffKeys
                        .filter((k) => rows[0][k] !== undefined && rows[0][k] !== 'N/A')
                        .map((k) => `${k}=${rows[0][k]}`)
                        .join(', ');
                    desc += `  ${parts}\n`;
                } else {
                    // 多行：先展示公共的非时间字段
                    const sharedParts = diffKeys
                        .filter((k) => !skipDedupeKeys.has(k))
                        .filter((k) => rows[0][k] !== undefined && rows[0][k] !== 'N/A')
                        .map((k) => `${k}:${rows[0][k]}`)
                        .join(', \n');
                    desc += `${sharedParts}\n`;

                    // 再逐行展示 datetime 和 srcip
                    for (const row of rows) {
                        const timeParts = [...skipDedupeKeys]
                            .filter((k) => row[k] !== undefined && row[k] !== 'N/A')
                            .map((k) => `${k}=${row[k]}`)
                            .join(', ');
                        desc += `${timeParts}\n`;
                    }
                }
            }
        }
        alertDescriptions.push(desc); // 整组只 push 一条
    }
    return alertDescriptions;
}

function showFlag(type, title, body, close) {
    AJS.flag({
        type: type,
        title: DOMPurify.sanitize(title),
        body: DOMPurify.sanitize(body),
        close: close
    });

    // addButton('hide-reminder', 'Hide Reminder', hideAllFlag);

    // 为 flag 的内容区域添加滚动条样式
    const flagBody = $('#aui-flag-container > div > div');
    flagBody.css({
        'overflow': 'auto',
        'max-height': '150px' // 添加最大高度，超出部分将出现滚动条
    });

    // 为 flag 的container区域添加滚动条样式
    const flagContainer = $('#aui-flag-container');
    flagContainer.css({
        'overflow': 'auto',
        'overflow-x': 'hidden', //隐藏水平滚动条
        'max-height': '90%' // 添加最大高度，超出部分将出现滚动条
    });
}

/**
 * This function shows alert message in dialog and create a copy button
 * @param {string} body - Alert Message String
 */
function showDialog(body) {
    // avoid editor treat double backslash as breakline and avoid xss attack
    body = body.replace(/\\\\/g, '\\');
    // 2. 将制表符 \t 替换为 4 个不换行空格 (\u00a0)
    body = body.replace(/\t/g, '\u00a0\u00a0\u00a0\u00a0');

    // 3. 然后再进行安全过滤
    body = DOMPurify.sanitize(body);

    // Create custom dialog style
    const customDialogContent = AJS.$(`<section
            id="custom-dialog"
            class="aui-dialog2 aui-dialog2-large aui-layer"
            role="dialog"
            tabindex="-1"
            data-aui-modal="true"
            data-aui-remove-on-hide="true"
            aria-labelledby="dialog-show-button--heading"
            aria-describedby="dialog-show-button--description"
            hidden
        >
            <header class="aui-dialog2-header">
                <h2 class="aui-dialog2-header-main" id="dialog-show-button--heading">Description</h2>
            </header>
            <div class="aui-dialog2-content" id="dialog-show-button--description">
                <p style="word-wrap: break-word; white-space: pre-line">${body}</p>
            </div>
            <footer class="aui-dialog2-footer">
                <div class="aui-dialog2-footer-actions">
                    <button id="dialog-copy-button" class="aui-button aui-button-primary">Copy</button>
                    <button id="dialog-close-button" class="aui-button aui-button-link">Close</button>
                </div>
            </footer>
        </section>`);

    // Show the dialog
    AJS.dialog2(customDialogContent).show();

    // Close the dialog
    AJS.$('#dialog-close-button').on('click', function (e) {
        e.preventDefault();
        AJS.dialog2(customDialogContent).hide();
        //tippy.destroy();
    });

    // Init tippy instance
    tippy('#dialog-copy-button', {
        content: 'Copy Success',
        placement: 'bottom',
        trigger: 'click'
    });

    // Copy description text
    AJS.$('#dialog-copy-button').on('click', function () {
        const textToCopy = customDialogContent.find('#dialog-show-button--description').text().trim();

        // Create Clipboard instance
        const clipboard = new ClipboardJS('#dialog-copy-button', {
            text: function () {
                return textToCopy;
            }
        });

        // Copy success
        clipboard.on('success', function (e) {
            clipboard.destroy();
            e.clearSelection();
        });
    });
}

/**
 * This function registers a Tampermonkey search menu command
 * @param {Array} searchEngines - Search engines array containing the Jira, VT, AbuseIPDB
 */
function registerSearchMenu() {
    console.log('#### Code registerSearchMenu run ####');
    const LogSourceDomain = $('#customfield_10223-val').text().trim() || '*';
    const Host = function () {
        let search = {
            'Source IP(s) and Hostname(s)': $('#customfield_10206-val').text().trim(),
            'Destination IP(s) and Hostname(s)': $('#customfield_10208-val').text().trim(),
            'Hostname(s)': $('#customfield_16700-val').text().trim()
        };
        if (summary.toLowerCase().includes('cortex xdr')) {
            return `AND 'Hostname(s)' ~ '${search['Hostname(s)']}'`;
        } else if (search['Source IP(s) and Hostname(s)']) {
            return `AND 'Source IP(s) and Hostname(s)' ~ '${search['Source IP(s) and Hostname(s)']}'`;
        } else if (search['Destination IP(s) and Hostname(s)']) {
            return `AND 'Destination IP(s) and Hostname(s)' ~ '${search['Destination IP(s) and Hostname(s)']}'`;
        } else {
            return '';
        }
    };
    let cachedEntry = GM_getValue('cachedEntry', null);

    let url = `${
        cachedEntry['hk']
    }/issues/?jql=text ~ "%s" AND "Log Source Domain" ~ "%D" ${Host()} and project = mss ORDER BY created DESC`;
    if (window.location.href.includes(cachedEntry['macao'].split('//')[1])) {
        url = `${cachedEntry['macao']}/issues/?jql=text ~ "%s" ORDER BY created DESC`;
    }
    console.log('===url', url);

    const searchEngines = [
        {
            name: 'Jira',
            url: url
        },
        { name: 'VT', url: 'https://www.virustotal.com/gui/search/%s' },
        { name: 'whatismyipaddress', url: 'https://whatismyipaddress.com/ip/%s' },
        { name: 'AbuseIPDB', url: 'https://www.abuseipdb.com/check/%s' },
        {
            name: 'Base64 Decode',
            url: `https://cyberchef.org/#recipe=From_Base64('A-Za-z0-9%2B/%3D',true,false)&input=%b`
        }
    ];
    searchEngines.forEach((engine) => {
        GM_registerMenuCommand(engine.name, () => {
            const selectedText = window.getSelection().toString();
            const searchURL = engine.url
                .replace('%s', selectedText)
                .replace('%D', LogSourceDomain)
                .replace('%b', btoa(selectedText));
            if (selectedText.length === 0) {
                showFlag('error', 'No text selected', 'Please select some text and try again', 'auto');
            } else {
                window.open(searchURL, '_blank');
            }
        });
    });
}

/**
 * This function registers custom add/remove quick reply menus in Tampermonkey
 * Add custom reply: input custom reply and store in local
 * Remove quick reply: remove all local storage custom replies
 */
function registerCustomQuickReplyMenu() {
    GM_registerMenuCommand('Add Custom Quick Reply', () => {
        const userInput_name = prompt('Enter saved quick reply name (the name should be unique)').toString();
        const userInput_reply = prompt('Enter a custom quick reply (<br> is used for line break)').toString();
        if (userInput_name !== null && userInput_reply !== null) {
            const key = `customReply_${userInput_name}`;
            // local save
            localStorage.setItem(key, userInput_reply);
        }
    });

    GM_registerMenuCommand('Remove Custom Quick Reply', () => {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('customReply_')) {
                localStorage.removeItem(key);
            }
        }
        showFlag('success', 'Cleared All Custom Replies', '', 'auto');
    });
    GM_registerMenuCommand('MDE Assist', () => {
        let MDE_Assist_ = localStorage.getItem('MDE_Assist');
        const MDE_Assist = prompt(
            'Whether MDE Assist is enabled(Example:enable  1, disable   0)',
            MDE_Assist_
        ).toString();
        localStorage.setItem('MDE_Assist', MDE_Assist);
    });
    GM_registerMenuCommand('CheckOldLog', () => {
        let CheckOldLog_ = localStorage.getItem('CheckOldLog');
        const CheckOldLog = prompt(
            'Whether CheckOldLog is enabled(Example:enable  1, disable   0)',
            CheckOldLog_
        ).toString();
        localStorage.setItem('CheckOldLog', CheckOldLog);
    });
}

/**
 * This function create a Quick Reply button in editor
 */
function QuickReply() {
    const replyButton = `<button class="aui-button aui-dropdown2-trigger" aria-controls="is-radio-checked">Quick Reply</button>
    <aui-dropdown-menu id="is-radio-checked">
    <aui-section id="reply">
       <aui-item-radio interactive>Close ticket</aui-item-radio>
        <aui-item-radio interactive>Monitor ticket</aui-item-radio>
        <aui-item-radio interactive>Waiting ticket</aui-item-radio>
        <aui-item-radio interactive>Ask close ticket</aui-item-radio>
        <aui-item-radio interactive>Waiting Full Scan</aui-item-radio>
        <aui-item-radio interactive>Ask for Whitelist</aui-item-radio>
        <aui-item-radio interactive>Whitelist Done</aui-item-radio>
		<aui-item-radio interactive>Agent recover</aui-item-radio>
        <aui-item-radio interactive>Leaked Credentials</aui-item-radio>
		<aui-item-radio interactive>Compromised Accounts</aui-item-radio>
		<aui-item-radio interactive>Log resume</aui-item-radio>
		<aui-item-radio interactive>Decommissioned agent</aui-item-radio>
		<aui-item-radio interactive>关闭工单</aui-item-radio>
		<aui-item-radio interactive>通知相关方</aui-item-radio> 
    </aui-section>
    </aui-dropdown-menu>`;
    const commentBar = $($('.aui-toolbar2-primary')[1]);
    commentBar.append(replyButton);

    const commentBarSection = document.querySelector('aui-section#reply');
    const replyComment = {
        'Close ticket': 'Dear Customer,<br>Thanks for your reply, we will close this ticket.<br>Best Regards.',
        'Monitor ticket': 'Dear Customer,<br>Thanks for your reply, we will keep monitor.<br>Best Regards.',
        'Waiting ticket': 'Dear Customer,<br>Thanks, we look forward to hearing from you.',
        'Ask close ticket': 'Dear Customer,<br>Could we close this ticket.Thanks',
        'Waiting Full Scan':
            'Dear Customer,<br>Full scan have been triggered , if suspicious files detected new MDE alert/ticket will be created.',
        'Ask for Whitelist':
            'Dear Customer,<br>If the activity is legitimate. Can we add the ticket to white list?<br>Best Regards.',
        'Whitelist Done':
            'Dear Customer,<br>We have informed the relevant parties to add this ticket to the white list and will close this ticket<br>Best Regards.',
        'Leaked Credentials':
            '<p>Dear Client,</p><p>Our Cyber Threat Intelligence investigated the incident and found &lt;Number&gt; leaked credentials related to your organization exposed in dark web. The credentials are listed below:</p><table width="962" class="mce-item-table"><tbody><tr><td width="137"><div><p><strong>EMAIL/USERNAME</strong></p></div></td><td width="137"><div><p><strong>PASSWORD TYPE</strong></p></div></td><td width="137"><div><p><strong>PASSWORD</strong></p></div></td><td width="137"><div><p><strong>SOURCE</strong></p></div></td><td width="137"><div><p><strong>PRICE</strong></p></div></td><td width="137"><div><p><strong>POSTED DATE</strong></p></div></td><td width="137"><div><p><strong>SERVICE</strong></p></div></td></tr><tr><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td></tr></tbody></table><p>[Source Detail from Kela]</p><p>&lt;SOURCE Details/Description&gt;</p><p>[Service if disclose need check]</p><p>As per our open-source investigation through passive means, we observe that:</p><p>&lt; SERVICE&gt; appear to be &lt;SERVICE USAGE&gt;</p><p>[Recommendation]</p><p>We recommend confirming that the service coverage is to customers only, or whether it also includes staff and/or third-party, and evaluate if accounts with administrative privileges require a password change. &nbsp;We also recommend to heighten monitoring of customer login to indicate anomalies in location or timing, and review password policies and evaluate if there is a need to strengthen (e.g., mandate password rotation regularly). A further recommendation is to reach out to these account holders if the accounts are still active, and request that they change their passwords.</p><p>Please do not hesitate to reach out to us if you have any queries. Thank you.</p><p>Best Regards,<br>Cyber Threat Intelligence Team</p>',
        'Compromised Accounts':
            '<p>Dear Client,</p><p>Our Cyber Threat Intelligence investigated the incident and found&nbsp;&lt;Number&gt; compromised accounts related to your organisation exposed in dark web. The credentials are listed below:</p><table width="962" class="mce-item-table"><tbody><tr><td width="137"><div><p><strong>EMAIL/USERNAME</strong></p></div></td><td width="137"><div><p><strong>PASSWORD TYPE</strong></p></div></td><td width="137"><div><p><strong>PASSWORD</strong></p></div></td><td width="137"><div><p><strong>SOURCE</strong></p></div></td><td width="137"><div><p><strong>PRICE</strong></p></div></td><td width="137"><div><p><strong>POSTED DATE</strong></p></div></td><td width="137"><div><p><strong>SERVICE</strong></p></div></td></tr><tr><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td><td width="137"><br data-mce-bogus="1"></td></tr></tbody></table><p>[Source Detail from Kela]</p><p>&lt;SOURCE Details/Description&gt;</p><p>[Service if disclose need check]</p><p>As per our open-source investigation through passive means, we observe that:</p><p>&lt; SERVICE&gt; appear to be &lt;SERVICE USAGE&gt;&nbsp;</p><p>[Recommendation]</p><p>We recommend confirming that the service coverage is to customers only, or whether it also includes staff and/or third-party, and evaluate if accounts with administrative privileges require a password change. &nbsp;We also recommend to heighten monitoring of customer login to indicate anomalies in location or timing, and review password policies and evaluate if there is a need to strengthen (e.g., mandate password rotation regularly). A further recommendation is to reach out to these account holders if the accounts are still active, and request that they change their passwords.</p><p>Please do not hesitate to reach out to us if you have any queries. Thank you.</p><p>Best Regards,<br>Cyber Threat Intelligence Team</p>',
        'Log resume':
            'Dear Customer,<br>Thanks for your reply, <br>Log resumed, we will close this ticket.<br>Best Regards.',
        'Decommissioned agent':
            'Dear Customer,<br>Thank you for confirming the affected endpoint WINDCSRV1, WINDCSRV2 has been decommissioned.<br>As a standard housekeeping measure, our SIEM will retain the disconnected agent record for up to **100 days** from the last successful check-in.<br>- If the agent reconnects within the 100-day window, the endpoint may re-enter our monitoring scope.<br>- After **100 days** of continuous disconnection, the agent/endpoint entry will be removed from our SIEM monitoring scope.<br>We will close this ticket now. If you have any questions, please reopen the ticket and let us know.',
        'Agent recover':
            'Dear Customer,<br>Thanks for your reply,<br>The agent is now active and we will close this case<br>Best Regards.',
        '关闭工单': '尊敬的客户，<br>感谢您的回复，我们将关闭此工单。 <br>祝您生活愉快。<br>',
        '通知相关方': '尊敬的客户，<br>我们已通知相关方，如有更新会及时通知。<br>祝您生活愉快。<br>'
    };

    // Check local storage at initialization time
    function getAllCustomReply() {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('customReply_')) {
                const storedReply = localStorage.getItem(key).toString();
                const storeReplyName = key.split('_')[1].toString();
                replyComment[storeReplyName] = storedReply;
                $('#reply').append(`<aui-item-radio interactive>${storeReplyName}</aui-item-radio>`);
            }
        }
    }
    getAllCustomReply();

    try {
        if (commentBarSection !== null) {
            commentBarSection.addEventListener('change', function (e) {
                if (e.target.hasAttribute('checked')) {
                    tinymce.activeEditor.setContent('');
                    let replyValue = replyComment[e.target.textContent];
                    tinymce.activeEditor.execCommand('mceInsertContent', false, replyValue);
                }
            });
        }
    } catch (error) {
        console.error(error);
    }
}

/**jsonView */
function jsonToTree(data) {
    let flag = false;
    let html = '<ul class="code-java" style="list-style-type: none;margin-top: 0px;padding-left: 20px;">';
    if (Array.isArray(data)) {
        let temp = '[';
        data.forEach((element) => {
            temp += jsonToTree(element);
        });
        html += temp + '],';
    } else if (data != null && typeof data === 'object' && Object.keys(data).length !== 0) {
        flag = true;
        for (let key in data) {
            if (data.hasOwnProperty(key)) {
                html += '<li class="code-quote">"' + key + '": ';
                if (Array.isArray(data[key])) {
                    let temp = '[';
                    data[key].forEach((element) => {
                        temp += jsonToTree(element);
                    });
                    html += temp + '],';
                } else if (typeof data[key] === 'object') {
                    try {
                        if (Object.keys(data[key]).length == 0) {
                            html += '{},';
                        } else {
                            const str = jsonToTree(data[key]);
                            html += str;
                        }
                    } catch (TypeError) {
                        html += '"",';
                    }
                } else {
                    html += '"' + data[key].toString() + '",';
                }
                html += '</li>';
            }
        }
    } else {
        html += '"' + data.toString() + '",';
    }
    if (flag === true) {
        html = '{' + html + '},';
    }
    html += '</ul>';
    return html;
}

function ToWhitelist() {
    var LogSourceDomain = $('#customfield_10223-val').text().trim();
    let DecoderName = $('#customfield_10807-val').text().trim().toLowerCase();
    let Component = 'Wazuh';
    if (DecoderName.includes('mde') || DecoderName.includes('m365')) {
        Component = 'MDE';
    }
    if (DecoderName.includes('cortex')) {
        Component = 'Cortex';
    }
    let whitelist = {
        summary: summary,
        LogSourceDomain: LogSourceDomain,
        Component: Component,
        MSS: window.location.href
    };
    localStorage.setItem('whitelist', JSON.stringify(whitelist));
    let cachedEntry = GM_getValue('cachedEntry', null);
    if (window.location.href.includes(cachedEntry['hk'])) {
        if (summary.toLowerCase().includes('agent disconnected')) {
            window.open(`${cachedEntry['hk']}/plugins/servlet/desk/portal/2/create/451`, '_blank');
        } else {
            window.open(`${cachedEntry['hk']}/plugins/servlet/desk/portal/2/create/206`, '_blank');
        }
    }
}

/**
 * This function registers two Tampermonkey exception menu command
 * Add Exception: adds the currently selected text to an exception list stored in local storage
 * Clear Exception: clears the exception list from local storage
 */
let exceptionKey = localStorage.getItem('exceptionKey')?.split(',') || [];
let notifyKey = [...exceptionKey];
function registerExceptionMenu() {
    console.log('#### Code registerExceptionMenu run ####');
    GM_registerMenuCommand('Add Exception', () => {
        const selection = window.getSelection().toString().trim();
        if (!selection) {
            showFlag('error', 'No Issue Key selected', '', 'auto');
            return;
        }
        exceptionKey.push(selection);
        localStorage.setItem('exceptionKey', exceptionKey.toString());
        showFlag('success', '', `Added <strong>${selection}</strong> successfully`, 'auto');
    });

    GM_registerMenuCommand('Clear Exception', () => {
        localStorage.setItem('exceptionKey', '');
        exceptionKey = notifyKey = [];
        showFlag('success', 'Cleared All Issue Key', '', 'auto');
    });

    GM_registerMenuCommand('JsonViewer', () => {
        var isJson = function (str) {
            try {
                JSON.parse(str);
            } catch (e) {
                showFlag('error', 'Please select json format data', '', 'auto');
                return false;
            }
            return true;
        };
        let selection = window.getSelection().toString().trim();
        if (!selection) {
            showFlag('error', 'No Issue Key selected', '', 'auto');
            return;
        } else if (isJson(selection)) {
            var jsonData = jsonToTree(JSON.parse(selection));
            /**  var jsonView = document.createElement('pre');
            jsonView.textContent = JSON.stringify(jsonData,null,2);
            **/
            showDialog(jsonData, 'Json Format');
        }
    });
}

/**
 * This function creates audio and checkbox controls and adds them to the Jira share button's parent node
 * @returns {Object} Object containing references to the audio control and audio checkbox, keep checkbox, prompt checkbox
 */
// ## In the future, the alert sound will be migrated to another server, and more fun music will be added.
function createNotifyControls() {
    console.log('#### Code createNotifyControls run ####');
    const operationsBar = $('div.saved-search-operations.operations');
    const audioControl = $('<span></span>');

    function createAudioControl(parentNode) {
        const currentDate = new Date();
        const audioURL =
            currentDate.getHours() >= 9 && currentDate.getHours() < 21
                ? 'https://static-file.mike.dpdns.org/12221.wav'
                : 'https://static-file.mike.dpdns.org/alerts.wav';
        audioControl.html(`<audio id="myAudio" src="${audioURL}" type="audio/mpeg" controls></audio>`);
        parentNode.prepend(audioControl);
    }

    function createCheckbox(parentNode, localStorageKey, checkStatus) {
        const checkbox = $('<span></span>');
        const value = localStorage.getItem(localStorageKey);
        checkbox.html(
            `<input type="checkbox" name="${localStorageKey}" ${
                value == 'true' ? 'checked' : checkStatus ? 'checked' : ''
            }>${localStorageKey}`
        );
        checkbox.find('input').on('click', () => {
            localStorage.setItem(localStorageKey, checkbox.find('input').prop('checked'));
        });
        parentNode.prepend(checkbox);
        return checkbox;
    }
    createAudioControl(operationsBar);
    const audioCheckbox = createCheckbox(operationsBar, 'audioNotify', false);
    const keepCheckbox = createCheckbox(operationsBar, 'keepAudio', false);
    const promptCheckbox = createCheckbox(operationsBar, 'prompt', true);

    return { audioControl, audioCheckbox, keepCheckbox, promptCheckbox };
}

/**
 * Check for updates in the issues list and play a sound if new issues are found
 * @param {Object} NotifyControls - Object containing the audio control, audio checkbox, keep checkbox, prompt checkbox
 */
function checkupdate(NotifyControls) {
    console.log('#### Code checkupdate run ####');
    const { audioControl, audioCheckbox, keepCheckbox, promptCheckbox } = NotifyControls;
    const table = $('tbody');
    if (!table.length) return;
    let cachedEntry = GM_getValue('cachedEntry', null);

    let Tickets = '';
    table.find('tr').each(function () {
        const summary = $(this).find('.summary p').text().trim();
        const issuekey = $(this).find('.issuekey a.issue-link').attr('data-issue-key');
        if (!notifyKey.includes(issuekey)) {
            notifyKey.push(issuekey);
            Tickets += `${summary}==${issuekey}\n`;
        }
    });
    if (Tickets || keepCheckbox.find('input').prop('checked')) {
        if (audioCheckbox.find('input').prop('checked')) {
            audioControl.find('audio').get(0).currentTime = 0;
            audioControl.find('audio').get(0).play();
        }
    }

    $('.aui-banner').remove();
    let overdueTickets = '';
    table.find('tr').each(function () {
        const issuekey = $(this).find('.issuekey a.issue-link').attr('data-issue-key');
        const datetime = new Date($(this).find('.updated time').attr('datetime'));
        const currentTime = new Date();
        const diffMs = currentTime - datetime;
        const diffMinutes = Math.floor(diffMs / 60000);
        if (diffMinutes > 30 && diffMinutes < 120) {
            overdueTickets += `<a href="${cachedEntry['hk']}/browse/${issuekey}" target="_blank">${issuekey}</a>, `;
        }
    });
    if (overdueTickets && promptCheckbox.find('input').prop('checked')) {
        GM_addStyle(`
        .aui-banner.aui-banner-warning {
            background-color: #ffab00 !important;
            color: black !important;
        }
    `);
        AJS.banner({
            body: `Ticket: ${overdueTickets}<br>30 minutes have passed since the ticket's status changed, please handle it as soon as possible`,
            type: 'warning'
        });
    }
}

function fetchData(url, apiKey) {
    GM_xmlhttpRequest({
        method: 'GET',
        url: url,
        headers: {
            'api-key': apiKey
        },
        timeout: 4000, // 超过4秒未获取到文件则使用缓存文件
        onload: function (response) {
            if (response.status === 200) {
                const data = JSON.parse(response.responseText)['data'];
                console.log(data);
                let cachedEntry = {};
                data['website'].forEach((item, index) => {
                    if (item && item['name'] == 'hk' && item['url']) {
                        cachedEntry['hk'] = item['url'];
                    }
                    if (item && item['name'] == 'macao' && item['url']) {
                        cachedEntry['macao'] = item['url'];
                    }
                    GM_setValue('cachedEntry', cachedEntry);
                });
                GM_setValue('cachedMappingContent', data['mapping']);
                GM_setValue('cachedKeywordsContent', data['keywords']);
                GM_setValue('cachedWebsiteContent', data['website']);
                GM_setValue('cachedWhitehashContent', data['whitehash']);
                GM_setValue('cachedLogsourcedomainOorg', data['logsourcedomain2org']);
                console.log('===', data['logsourcedomain2org']);
            } else {
                console.error('Error fetching cachedContent:', response.status);
            }
        },
        ontimeout: function () {
            if (cachedKeywordsContent == null || cachedWebsiteContent == null || cachedWhitehashContent == null) {
                showFlag('Error', 'BTAS缓存数据获取失败', '未连接到 VPN，请连接后刷新页面', 'auto');
            }
        },
        onerror: function (error) {
            console.error('Error:', error);
        }
    });
}

/**
 * This function checks for specific keywords within a string
 * Advises the user to double-check and contact L2 or TL if suspicious.
 */
function checkKeywords() {
    console.log('#### Code checkKeywords run ####');
    function check(keywords) {
        const rawLog = $('#customfield_10219-val').text().trim().toLowerCase();
        const summary = $('#summary-val').text().trim().toLowerCase();
        let Raw_Crotex_alert = $('.code-java').text().trim().toLowerCase();

        for (const keyword of keywords) {
            if (
                rawLog.includes(keyword['keyword'].toLowerCase()) ||
                Raw_Crotex_alert.includes(keyword['keyword'].toLowerCase()) ||
                summary.includes(keyword['keyword'].toLowerCase())
            ) {
                AJS.banner({
                    body: `\"${keyword['keyword']}\" was found in the ticket, it is maybe used for "${keyword['remark']}", please double-check and contact L2 or TL if suspicious.`
                });
            }
        }
    }
    const cachedKeywordsContent = GM_getValue('cachedKeywordsContent', null);
    check(cachedKeywordsContent);
}

/**
 * This function is used for checking ATT&CK field
 */
function checkATTCK() {
    const status = $('#opsbar-transitions_more > span').text().trim();
    const attck = $('#rowForcustomfield_10220 > div > strong > label').text();
    if (status == 'Waiting for customer' && attck == '') {
        AJS.banner({ body: `The ATT&CK field is not filled in` });
    }
}

/**
 * This function is used for popping up MSS ticket considerations when clicked "Edit" and "Resolved" button or page loading.
 * Ticket Considerations file is store in cloud server
 * @param {Object} pageData - Gets the specified fields from the jira page
 */
function ticketNotify(pageData) {
    console.log('#### Code ticketNotify run ####');

    function fetchOrgNotifydict() {
        // 从本地存储获取缓存的文件内容和上次更新时间
        const cachedContent = GM_getValue('cachedFileContent', null);

        GM_xmlhttpRequest({
            method: 'GET',
            url: 'https://172.18.4.200/api/7vVKD9hF/notifys/',
            headers: {
                'api-key': 'Tnznjha3yhJgA7YG'
            },
            timeout: 4000, // 超过4秒未获取到文件则使用缓存文件
            onload: function (response) {
                if (response.status === 200) {
                    const data = JSON.parse(response.responseText)['data'];

                    // 本地无缓存，第一次获取文件保存到本地
                    if (cachedContent == null) {
                        // 更新本地存储中的文件内容和更新时间
                        GM_setValue('cachedFileContent', data);
                        checkNotify(data.items, pageData);
                    }
                    // 如果本地存储中有缓存，并且文件内容有变化
                    if (cachedContent !== null && JSON.stringify(cachedContent) !== JSON.stringify(data)) {
                        // 更新本地存储中的文件内容
                        GM_setValue('cachedFileContent', data);
                        // 使用最新文件
                        checkNotify(data.items, pageData);
                    }
                    // 本地存在缓存，且内容相同则使用缓存文件
                    if (cachedContent !== null && JSON.stringify(cachedContent) == JSON.stringify(data)) {
                        checkNotify(cachedContent.items, pageData);
                    }
                } else {
                    console.error('Error fetching orgNotifydict:', response.status);
                }
            },
            ontimeout: function () {
                if (cachedContent !== null) {
                    checkNotify(cachedContent.items, pageData);
                } else {
                    showFlag('Error', '文件获取失败', '未连接到 VPN，请连接后刷新页面', 'auto');
                }
            },
            onerror: function (error) {
                console.error('Error:', error);
            }
        });
    }
    fetchOrgNotifydict();

    function checkNotify(Notifydict, pageData) {
        // get button path
        const buttonMap = {
            Edit: '#edit-issue',
            Resolve: '#action_id_761',
            None: ''
        };
        const searchStrings = [];
        function showPopup(msg) {
            $('.popup-bg').remove(); // 移除旧弹窗
            const popup = $(`
                <div class="popup-bg" style="
                position:fixed;inset:0;display:flex;align-items:center;justify-content:center;
                background:rgba(0,0,0,0.5);z-index:9999;">
                <div style="
                    background:#fff;padding:40px 50px;border-radius:10px;
                    text-align:center;font-size:20px;box-shadow:0 0 20px rgba(0,0,0,0.3);">
                    <div>${msg}</div>
                    <div style="margin-top:25px;">
                    <button class="ok" style="font-size:18px;padding:8px 20px;margin:0 10px;">确定</button>
                    <button class="cancel" style="font-size:18px;padding:8px 20px;margin:0 10px;">取消</button>
                    </div>
                </div>
                </div>
            `);
            $('body').append(popup);
            popup.find('.ok, .cancel').on('click', () => popup.remove());
            popup.on('click', (e) => {
                if (e.target === popup[0]) popup.remove();
            });
        }

        // 查找并高亮指定字符串的函数
        function highlightTextInElement(selector, searchStrings) {
            const element = $(selector);
            if (element.length === 0) {
                console.error('未找到指定的元素');
                return;
            }
            let text;
            if (selector == '#description-val') {
                text = element.html();
            } else {
                text = element.text().trim();
            }

            // 对每个字符串进行高亮处理
            searchStrings.forEach((searchString) => {
                // 在文本中查找并替换匹配的字符串
                text = text.replace(
                    new RegExp(searchString, 'gi'),
                    (match) => `<span style="background-color: yellow;">${match}</span>`
                );
            });
            if (text.includes('</')) {
                text = text.replace(/document/g, '?');
            }
            // 将替换后的文本重新设置为元素的 HTML 内容
            element.html(text);
        }

        function checkProperties(properties, pageData, ticketname) {
            const condition = (property) => {
                const propertyArray = property.propertiesVal.split(',');
                let isAllConditionsMet = false;
                let andCondition = true;
                for (const val of propertyArray) {
                    try {
                        if (!property.conditionOptions) {
                            let isTrue = pageData[property.propertiesKey]
                                .toLowerCase()
                                .includes(val.trim().toLowerCase().replace('!', ''));
                            if (val.trim().toLowerCase().includes('!')) {
                                isTrue = !isTrue;
                            }
                            if (isTrue) {
                                if (property.propertiesKey == 'RawLog' || property.propertiesKey == 'Description') {
                                    searchStrings.push(val.trim());
                                }
                                isAllConditionsMet = true; // 如果任何一个属性满足条件，返回 true
                            }
                        }

                        switch (property.conditionOptions) {
                            case 'contain':
                                if (pageData[property.propertiesKey].toLowerCase().includes(val.trim().toLowerCase())) {
                                    isAllConditionsMet = true;
                                    if (property.propertiesKey == 'RawLog' || property.propertiesKey == 'Description') {
                                        searchStrings.push(val.trim());
                                    }
                                }
                                break;
                            case 'not contain':
                                if (
                                    !pageData[property.propertiesKey].toLowerCase().includes(val.trim().toLowerCase())
                                ) {
                                    isAllConditionsMet = true;
                                } else {
                                    andCondition = false;
                                }

                                break;
                            case 'equal':
                                if (pageData[property.propertiesKey].toLowerCase() === val.trim().toLowerCase()) {
                                    isAllConditionsMet = true;
                                }
                                break;
                            case 'not equal':
                                if (pageData[property.propertiesKey].toLowerCase() !== val.trim().toLowerCase()) {
                                    isAllConditionsMet = true;
                                }
                                break;
                            default:
                                console.log('Unknown.');
                        }
                    } catch (error) {
                        if (
                            error.name === 'TypeError' &&
                            error.message == "Cannot read properties of undefined (reading 'includes')"
                        ) {
                            console.warn(`${ticketname} 提醒未加条件，请检查配置`);
                        }
                    }
                }
                return isAllConditionsMet && andCondition; // 如果所有属性都不满足条件，则返回 false
            };
            properties = JSON.parse(properties);
            return properties.reduce((acc, property) => {
                return acc && condition(property);
            }, true);
        }
        let cachedEntry = GM_getValue('cachedEntry', null);
        let projectMap = {};
        projectMap[cachedEntry['hk'].split('//')[1]] = 'HK';
        projectMap[cachedEntry['macao'].split('//')[1]] = 'MO';

        for (const notify of Notifydict) {
            const { ticketname, starttime, endtime, message, properties, button, status, project } = notify;
            const isInTimeRange =
                (!starttime || new Date() >= new Date(starttime)) && (!endtime || new Date() <= new Date(endtime));
            const clickButton = buttonMap[button];

            if (status == 'Disable' || !isInTimeRange || projectMap[window.location.host] !== project) {
                continue;
            }

            if (checkProperties(properties, pageData, ticketname)) {
                if (clickButton == '') {
                    showFlag('warning', `${ticketname}`, `${message.replace(/\r?\n/g, '<br>')}`, 'manual');
                } else {
                    $(clickButton).on('click', () => {
                        showFlag('warning', `${ticketname}`, `${message.replace(/\r?\n/g, '<br>')}`, 'manual');
                    });
                    let cloud_condition = `${pageData['DecoderName']} ${pageData['LogSourceLocation']}`.toLowerCase();

                    if (button == 'Edit') {
                        showPopup(message.replace(/\r?\n/g, '<br>'));
                    }
                }

                let selector;
                if (project == 'HK') {
                    selector = '#field-customfield_10219 > div:first-child > div:nth-child(2)';
                } else if (project == 'MO') {
                    if (properties.includes('Description')) {
                        selector = '#description-val';
                    } else {
                        selector = '#field-customfield_10904 > div.twixi-wrap.verbose > div';
                    }
                }
                highlightTextInElement(selector, searchStrings);
            }
        }
    }
}
/**
 * Creates a new button and adds it to the DOM.
 * @param {string} id - The ID attribute for the new button element.
 * @param {string} text - The text content to display on the new button.
 * @param {string} onClick - The function to call when the button is clicked.
 */
function addButton(id, text, onClick) {
    console.log(`#### Add Button: ${text}  ####`);
    const toolbar = $('.aui-toolbar2-primary');
    // 重复添加的按钮不会被显示
    if ($('#' + id).length === 0) {
        const button = $('<a>')
            .attr('id', id)
            .addClass('aui-button toolbar-trigger')
            .append($('<span>').addClass('trigger-label').text(text))
            .click(onClick);
        toolbar.append($('<div>').addClass('aui-buttons pluggable-ops').append(button));
    }
}

function monitorList() {
    var summaryElements = document.querySelectorAll('.summary');
    summaryElements.forEach(function (element) {
        if (
            element.textContent.includes('WebAvailability') ||
            element.textContent.includes('SWIFT login activity and select activity detected')
        ) {
            var audio = document.getElementById('myAudio');
            audio.play();
        }
    });
    var time_to_first_response = document.querySelectorAll('.sla-tag.sla-tag-ongoing');
    time_to_first_response.forEach(function (element) {
        console.log(element.outerText.replace('min', ''), element.outerText.replace('min', '') < 30);
        if (element.outerText.includes('min') && element.outerText.replace('min', '') < 30) {
            var audio = document.getElementById('myAudio');
            audio.play();
            console.log('出现特殊情况');
        }
    });
}

class AlertHander {
    constructor(alertInfo, summary, raw_alert) {
        this.alertInfo = alertInfo;
        this.summary = summary;
        this.dialogId = 'alertDescriptionDialog';
        this.raw_alert = raw_alert;
    }
    generateDescription = () => {
        const alertDescriptions = [];
        for (const info of this.alertInfo) {
            let desc = `Observed ${this.summary.split(']')[1].trim()}\n`;
            Object.entries(info).forEach(([key, value]) => {
                if (value !== undefined && value !== ' ' && value !== '' && key !== 'Summary') {
                    if (key.toLowerCase() === 'createtime') {
                        desc += `<strong>createtime(<span class="red_highlight">GMT</span>):</strong> ${value}\n`;
                    } else {
                        desc += `<strong>${key}:</strong> ${value}\n`;
                    }
                }
            });
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n\n');
        showDialog(alertMsg);
    };
    addDescriptionButton(buttonId = 'generateDescription', buttonText = 'Description') {
        const num_alert = $('#customfield_10300-val').text().trim();
        if (this.raw_alert < num_alert) {
            AJS.banner({
                body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${this.raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
            });
        }
        addButton(buttonId, buttonText, () => this.generateDescription());
    }
}

/**
 * Creates three buttons on a JIRA issue page to handle Cortex XDR alerts
 * The buttons allow users to generate a description of the alerts, open the alert card page and timeline page
 */
function cortexAlertHandler(...kwargs) {
    console.log('#### Code cortexAlertHandler run ####');
    const { LogSourceDomain, summary, rawLog } = kwargs[0];
    const rawLog_debug = $('#field-customfield_10232 > div.twixi-wrap.verbose > div > div > div > pre').text();
    /**
     * Extracts the log information and organization name from the current JIRA issue page
     * @param {Object} orgDict - A dictionary that maps organization name to navigator name
     * @returns {Object} An object that contains the organization's name, organization's navigator URL, raw log information
     */
    let orgDict = {};
    const cachedWebsiteContent = GM_getValue('cachedWebsiteContent', null);
    if (cachedWebsiteContent != null) {
        cachedWebsiteContent.forEach((item, index) => {
            if (item && item['category'] == 'cortex' && item['url']) {
                orgDict[item['name']] = item['url'];
            }
        });
    } else {
        alert('cachedWebsiteContent is empty,please connect VPN get information');
    }
    let orgNavigator = orgDict[LogSourceDomain];
    let cortex_url = [];

    /**
     * Parse the relevant information from the raw log data
     * @param {Array} rawLog - An array of JSON strings representing the raw log data
     * @returns {Array} An array of objects containing the alert relevant information
     */
    function parseLog(cortex_log) {
        let alertInfo = [];
        let cortex_xdr;
        try {
            if (rawLog[0] != '') {
                rawLog.reduce((acc, log) => {
                    if (log.length == 0) {
                        return acc;
                    }
                    let cortex_log = JSON.parse(log);

                    if ('cortex_xdr' in cortex_log) {
                        cortex_xdr = cortex_log['cortex_xdr'];
                    } else {
                        cortex_xdr = cortex_log['cortex_xsiam'];
                        const target = cortex_xdr;
                        for (const key in target) {
                            if (Array.isArray(target[key]) && target[key].length === 1) {
                                target[key] = target[key][0]; // 提取数组中的唯一元素
                            }
                        }
                    }
                    console.log(cortex_xdr);

                    const { case_id, alert_id } = cortex_xdr;
                    cortex_url.push({ case_id: case_id, alert_id: alert_id });
                    process(cortex_xdr);
                }, []);
            } else {
                cortex_xdr = JSON.parse(cortex_log)['data']['cortex_xdr'];
                process(cortex_xdr);
            }
        } catch (error) {
            console.log(`Error: ${error.message}`);
        }

        function process(cortex_xdr) {
            try {
                const { source, alert_id, case_id, name, description, detection_timestamp } = cortex_xdr;
                console.log('===cortex_xdr', cortex_xdr);

                const isPANNGFW = source === 'PAN NGFW';
                const date = new Date(parseInt(detection_timestamp, 10));
                const pad = (n) => n.toString().padStart(2, '0');
                let dateTimeStr = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
                    date.getHours()
                )}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

                const alert = { source, alert_id, case_id, name, description, dateTimeStr };
                if (isPANNGFW) {
                    const {
                        action_local_ip,
                        action_local_port,
                        action_remote_ip,
                        action_remote_port,
                        action_pretty,
                        alert_link,
                        action
                    } = cortex_xdr;
                    alertInfo.push({
                        ...alert,
                        action_local_ip,
                        action_local_port,
                        action_remote_ip,
                        action_remote_port,
                        action_pretty,
                        alert_link,
                        action
                    });
                } else {
                    // 从 cortex_xdr 中提取所有需要的字段
                    const {
                        action_local_ip,
                        action_remote_ip,
                        action_file_macro_sha256,
                        action_file_path,
                        action_file_sha256,
                        action_process_image_sha256,
                        action_process_image_command_line,
                        action_external_hostname,
                        action_process_signature_status,
                        actor_process_image_path,
                        actor_process_image_sha256,
                        actor_process_command_line,
                        actor_process_signature_status,
                        causality_actor_process_command_line,
                        causality_actor_process_image_path,
                        causality_actor_process_image_sha256,
                        causality_actor_process_signature_status,
                        os_actor_process_image_path,
                        os_actor_process_command_line,
                        os_actor_process_image_sha256,
                        os_actor_process_signature_status,
                        action_pretty,
                        host_name,
                        host_ip,
                        user_name,
                        alert_link
                    } = cortex_xdr;

                    // 判断一个候选来源是否有实质内容（至少有 filepath 或 cmd 之一）
                    function isValidCandidate(candidate) {
                        return !!(candidate.filepath || candidate.cmd);
                    }

                    // 按语义优先级定义候选列表，顺序即优先级
                    const candidates = [
                        {
                            name: 'action',
                            sha256: action_file_sha256 || action_process_image_sha256,
                            file_signature_status: action_process_signature_status,
                            filepath: action_file_path,
                            cmd: action_process_image_command_line
                        },
                        {
                            name: 'actor',
                            sha256: actor_process_image_sha256,
                            file_signature_status: actor_process_signature_status,
                            filepath: actor_process_image_path,
                            cmd: actor_process_command_line
                        },
                        {
                            name: 'causality',
                            sha256: causality_actor_process_image_sha256,
                            file_signature_status: causality_actor_process_signature_status,
                            filepath: causality_actor_process_image_path,
                            cmd: causality_actor_process_command_line
                        },
                        {
                            name: 'os',
                            sha256: os_actor_process_image_sha256,
                            file_signature_status: os_actor_process_signature_status,
                            filepath: os_actor_process_image_path,
                            cmd: os_actor_process_command_line
                        }
                    ];

                    // 按优先级依次检查，取第一个有实质内容的候选
                    const best = candidates.find(isValidCandidate);

                    // 如果所有来源均为空，best 为 undefined，做好兜底
                    const file_signature_status = best?.file_signature_status;
                    let filepath = best?.filepath;
                    if (filepath && filepath.includes('\\_')) {
                        filepath = filepath.replace(/\\_/g, '&amp;#92;&amp;#95;');
                    }

                    const cmd = best?.cmd;
                    const sha256 = best?.sha256 && !WhiteFilehash(best.sha256) ? best.sha256 : undefined;

                    alertInfo.push({
                        ...alert,
                        host_name,
                        host_ip,
                        alert_link,
                        user_name,
                        file_signature_status,
                        filepath,
                        cmd,
                        sha256,
                        action_pretty,
                        action_local_ip,
                        action_remote_ip,
                        action_file_macro_sha256,
                        action_external_hostname
                    });
                }
            } catch (error) {
                console.error(`Error: ${error.message}`);
            }
        }

        return alertInfo;
    }
    const alertInfo = parseLog(rawLog_debug);
    /**
     * Define three functions for handling alert information:
     * generateDescription creates a description for each alert, and displays the combined description in an alert box
     * openCard opens a new window to display the alert card page for each alert
     * openTimeline opens a new window to display the timeline page for each alert
     */
    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            let {
                source,
                name,
                action_local_ip,
                action_local_port,
                action_remote_ip,
                action_remote_port,
                action_pretty,
                alert_link,
                action_external_hostname,
                dateTimeStr,
                description,
                action
            } = info;
            let unPanNgfw = [
                'host_name',
                'host_ip',
                'user_name',
                'sha256',
                'action_file_macro_sha256',
                'filepath',
                'file_signature_status',
                'cmd',
                'action_remote_ip',
                'action_local_ip',
                'description'
            ];

            const cachedMappingContent = GM_getValue('cachedMappingContent', null);
            if (source === 'PAN NGFW') {
                let desc = `Observed ${name}\ntimestamp: ${dateTimeStr}\nSrcip: ${action_local_ip}   Srcport: ${action_local_port}\nDstip: ${action_remote_ip}   Dstport: ${action_remote_port}\nAction: ${action}-${action_pretty}\n${
                    LogSourceDomain === cachedMappingContent['cca'] ? 'Cortex Portal: ' + alert_link + '\n' : ''
                }`;
                if (!description.includes('dataset = xdr_data')) {
                    desc += `description: ${description}\n`;
                } else {
                    desc += `\n`;
                }
                alertDescriptions.push(desc);
            } else {
                let desc = `Observed ${
                    name || summary
                }\ntimestamp(<span class="red_highlight">GMT+8</span>): </span>${dateTimeStr}\n</span>action: ${action_pretty}\n`;
                if (action_external_hostname) {
                    desc += `<span class="red_highlight">action_external_hostname: ${action_external_hostname}\n</span>`;
                }
                for (const key of unPanNgfw) {
                    if (Object.hasOwnProperty.call(info, key)) {
                        const value = info[key];
                        console.log(key, value);
                        if (value !== undefined && value !== 'N/A' && !value.includes('= xdr_')) {
                            if (key == 'event_evidence') {
                                desc += `${key}: ${value.replace(/</g, '&lt;').replace(/>/g, '&gt;')}\n`;
                            } else {
                                desc += `${key}: ${value}\n`;
                            }
                        }
                    }
                }
                if (info['action_file_macro_sha256'] || info['sha256']) {
                    desc += `<a href="https://www.virustotal.com/gui/file/${
                        info['action_file_macro_sha256'] || info['sha256']
                    }">https://www.virustotal.com/gui/file/${info['action_file_macro_sha256'] || info['sha256']}</a>\n`;
                }
                alertDescriptions.push(desc);
            }
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    function openCard() {
        let url = [];

        for (const info of alertInfo) {
            const { source, alert_id, case_id, alert_link } = info;
            console.log('alert_link', alert_link);
            if (alert_link != undefined) {
                // console.log('===', alert_link.split('/'));
                orgNavigator = 'https://' + alert_link.split('/')[2] + '/';
            }
            if (orgNavigator) {
                let cardURL, case_url;
                switch (source) {
                    case 'XDR Analytics':
                        cardURL = `${orgNavigator}card/analytics2/${alert_id}`;
                        break;
                    case 'Correlation':
                        cardURL = `${orgNavigator}alerts/${alert_id}`;
                        break;
                    default:
                        cardURL = `${orgNavigator}card/alert/${alert_id}`;
                        break;
                }
                case_url = `${orgNavigator}incidents/alerts_and_insights?caseId=${case_id}`;
                if (!url.includes(case_url)) {
                    window.open(case_url, '_blank');
                    console.log('===', case_url);
                }
                url.push(case_url);
                if (!url.includes(cardURL)) {
                    window.open(cardURL, '_blank');
                    console.log('===', cardURL);
                }
                url.push(cardURL);
            } else {
                showFlag('error', '', `There is no <strong>${LogSourceDomain}</strong> Navigator on Cortex`, 'auto');
            }
        }
    }
    function openTimeline() {
        for (const info of alertInfo) {
            const { source, alert_id } = info;
            if (orgNavigator) {
                let timelineURL;
                switch (source) {
                    case 'Correlation':
                        showFlag(
                            'error',
                            '',
                            `Source of the Alert is <strong>${source}</strong>, There is no Timeline on Cortex`,
                            'auto'
                        );
                        break;
                    default:
                        timelineURL = `${orgNavigator}forensic-timeline/alert_id/${alert_id}`;
                        break;
                }
                timelineURL && window.open(timelineURL, '_blank');
            } else {
                showFlag('error', '', `There is no <strong>${LogSourceDomain}</strong> Navigator on Cortex`, 'auto');
            }
        }
    }
    addButton('generateDescription', 'Description', generateDescription);
    addButton('openCard', 'Card', openCard);
    addButton('openTimeline', 'Timeline', openTimeline);
}

function WineventAlertHandler(...kwargs) {
    console.log('#### Code WineventAlertHandler run ####');
    let { rawLog, summary, LogSourceDomain } = kwargs[0];
    var raw_alert = 0;
    const num_alert = $('#customfield_10300-val').text().trim();
    const rawLog_debug = $('#field-customfield_10232 > div.twixi-wrap.verbose > div > div > div > pre').text();
    let rawLog_debug_json = '';
    try {
        rawLog_debug_json = JSON.parse(rawLog_debug);
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
    let host_ip = rawLog_debug_json?.agent?.ip || '';
    let host_name = rawLog_debug_json?.agent?.name || '';

    summary = summary.replace(/[\[(].*?[\])]/g, '');
    let messages = '';
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                const { win } = JSON.parse(log);
                raw_alert += 1;
                const { eventdata, system } = win;
                const alertHost = system.computer;
                let systemTime = system.systemTime;
                systemTime = new Date(systemTime.split('.')[0]);
                systemTime.setHours(systemTime.getHours() + 16);
                systemTime = systemTime.toISOString().split('.')[0];
                let eventID = system.eventID;

                const content = (system?.message || '').replace(/^"|"$/g, '');
                const lines = content.split(/\r?\n/);
                const message = lines[0] || '';
                if (message != '') {
                    messages += (system?.message || '').replace(/^"|"$/g, '');
                    messages +=
                        '\n--------------------------------------------------------------------------------------\n';
                }
                acc.push({ systemTime, alertHost, ...eventdata, host_ip, eventID, message });
            } catch (error) {
                console.error(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    console.log('===', alertInfo);

    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        let alertDescriptions;
        let desc = `Observed ${summary.split(']').at(-1)}\n`;
        if (
            summary.toLocaleLowerCase().includes('possible password spraying attacks') ||
            summary.toLocaleLowerCase().includes('concurrent login attempt failure')
        ) {
            alertDescriptions = aggregateDescription(alertInfo, desc);
        } else {
            alertDescriptions = [];
            for (const info of alertInfo) {
                desc = `Observed${summary}\nHost: ${info.alertHost}\n`;
                if (info.host_ip) {
                    desc += `Host_IP: ${info.host_ip}\n`;
                }

                for (const key in info) {
                    if (Object.hasOwnProperty.call(info, key)) {
                        const value = info[key];
                        if (key == 'systemTime') {
                            desc += `systemTime(<span class="red_highlight">UTC+8</span>): ${info.systemTime}\n`;
                        } else if (value !== undefined && value !== '' && key != 'host_ip') {
                            console.log('===', key, value);
                            desc += `${key}: ${value}\n`;
                        }
                    }
                }
                alertDescriptions.push(desc);
            }
        }

        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    function showWinevent() {
        showDialog(messages);
    }
    addButton('generateDescription', 'Description', generateDescription);
    if (messages != '') {
        addButton('showWinevent', 'win_event', showWinevent);
    }
}

function FortigateAlertHandler(...kwargs) {
    let { rawLog, summary, LogSourceDomain, DecoderName } = kwargs[0];
    var raw_alert = 0;
    const num_alert = $('#customfield_10300-val').text().trim();
    const idx = summary.indexOf(']');
    summary = idx !== -1 ? summary.slice(idx + 1).trim() : summary.trim();
    function ParseFortigateLog(rawLog) {
        const alertInfos = rawLog.reduce((acc, log) => {
            if (log == '') {
                return acc;
            }
            let jsonData = {};
            const regex = /(\w+)=(["'].*?["']|\S+)/g;
            let matchresult;
            raw_alert += 1;
            while ((matchresult = regex.exec(log)) !== null) {
                let key = matchresult[1];
                let value = matchresult[2];
                if (value.startsWith('"') && value.endsWith('"')) {
                    value = value.slice(1, -1);
                } else if (value.startsWith("'") && value.endsWith("'")) {
                    value = value.slice(1, -1);
                }
                jsonData[key] = value;
            }
            console.log('===jsonData', jsonData);
            acc.push(jsonData);
            return acc;
        }, []);
        return [...new Set(alertInfos)];
    }

    const alertInfos = ParseFortigateLog(rawLog);
    function ExtractAlertInfo(ExtractAlertInfo) {
        const extract_alert_infos = alertInfos.reduce((acc, alertInfo) => {
            let {
                date,
                time,
                srcip,
                srcport,
                srccountry,
                dstip,
                dstport,
                dstcountry,
                hostname,
                url,
                referralurl,
                action,
                devname,
                user,
                cfgattr,
                msg,
                forwardedfor,
                analyticscksum,
                from,
                to,
                remip,
                ref,
                policyname,
                filename,
                ip,
                app,
                status,
                userip,
                level,
                logdesc,
                reason
            } = alertInfo;
            let arr = [];
            if (summary.toLowerCase().includes('infected file detected in fortigate')) {
                let vt_url;
                if (url) {
                    vt_url = 'https://www.virustotal.com/gui/domain/' + url.split('/')[2];
                } else {
                    vt_url = 'https://www.virustotal.com/gui/ip-address/' + srcip;
                }
                let sum = 'https://www.virustotal.com/gui/search/' + analyticscksum;
                arr.push(`<a href="${vt_url}">${vt_url}</a>`);
                arr.push(`<a href="${sum}">${sum}</a>`);
            } else if (summary.toLowerCase().includes('connection attempt')) {
                let vt_url = 'https://www.virustotal.com/gui/ip-address/' + dstip;
                arr.push(`<a href="${vt_url}">${vt_url}</a>`);
            } else if (summary.toLowerCase().includes('connection to newly registered domain')) {
                let vt_url = 'https://www.virustotal.com/gui/domain/' + hostname;
                arr.push(`<a href="${vt_url}">${vt_url}</a>`);
            } else if (summary.toLowerCase().includes('non-office hour successful vpn login')) {
                let vt_url = 'https://www.virustotal.com/gui/ip-address/' + remip;
                arr.push(`<a href="${vt_url}">${vt_url}</a>`);
            }
            ref = ref || undefined;

            if (ref) {
                ref = ref.replace(/^hXXp\[:\]/i, 'http:');
                ref = `<a href="${ref}">${ref}</a>`;
            }
            const extract_alert_info = {
                datetime: date ? `${date} ${time}` : undefined,
                srcip: srcip ? `${srcip}:${srcport}[${srccountry}]` : undefined,
                dstip: dstip ? `${dstip}:${dstport}[${dstcountry}]` : undefined,
                hostname: hostname,
                devname: devname,
                user: user,
                userip: userip,
                ip,
                url: url,
                filename: filename,
                action: action,
                status: status,
                cfgattr: cfgattr,
                logdesc: logdesc,
                msg: msg,
                reason: reason,
                policyname: policyname,
                referralurl: referralurl,
                forwardedfor: forwardedfor || undefined,
                analyticscksum: analyticscksum,
                from: from,
                to,
                remip: remip,
                VT: arr.length > 0 ? arr : undefined,
                ref: ref || undefined,
                app_name: app,
                level: level
            };
            acc.push(extract_alert_info);
            return acc;
        }, []);
        return extract_alert_infos;
    }
    function ExtractAlertInfo_sonicwall(alertInfos) {
        const extract_alert_infos = alertInfos.reduce((acc, alertInfo) => {
            let vt_url = 'https://www.virustotal.com/gui/ip-address/' + alertInfo.dst.split(':')[0];
            acc.push({
                time: alertInfo.time,
                msg: alertInfo.msg,
                src: alertInfo.src,
                srcZone: alertInfo.srcZone,
                natSrc: alertInfo.natSrc,
                dst: alertInfo.dst,
                dstZone: alertInfo.dstZone,
                natDst: alertInfo.natDst,
                proto: alertInfo.proto,
                rule: alertInfo.rule,
                VT: `<a href="${vt_url}">${vt_url}</a>`
            });
            return acc;
        }, []);
        return extract_alert_infos;
    }
    let extract_alert_infos = '';
    if (DecoderName == 'sonicwall') {
        extract_alert_infos = ExtractAlertInfo_sonicwall(alertInfos);
    } else {
        extract_alert_infos = ExtractAlertInfo(alertInfos);
    }

    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        let alertDescriptions = [];
        const text = summary.toLowerCase();
        const keywords = ['vpn multiple login failure with same ip', 'newly registered domain'];
        if (keywords.some((keyword) => text.includes(keyword))) {
            const prefix = `Observed ${summary}\n`;
            alertDescriptions = aggregateDescription(extract_alert_infos, prefix);
        } else {
            for (const info of extract_alert_infos) {
                let desc = '';
                if (LogSourceDomain == cachedMappingContent['kka']) {
                    desc = `观察到 ${summary}\n`;
                } else {
                    desc = `Observed ${summary}\n`;
                }
                Object.entries(info).forEach(([index, value]) => {
                    if (value !== undefined) {
                        desc += `${index}: ${value}\n`;
                    }
                });
                alertDescriptions.push(desc);
            }
        }

        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function CSAlertHandler(...kwargs) {
    let { rawLog, summary } = kwargs[0];
    var raw_alert = 0;
    const num_alert = $('#customfield_10300-val').text().trim();
    function parseCefLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                const regex = /(\b\w+=)([^=\s].*?)(?=\s+\w+=|$)/g;
                let match;
                const matches = {};
                while ((match = regex.exec(log)) !== null) {
                    let item = match[0].split('=');
                    matches[item[0]] = item.slice(1, item.length).join('=');
                }
                console.log('matches', matches);

                let cef_log = log.split('|');
                const cef_log_header = cef_log.slice(1, 7);
                console.log('===cef_log_header', cef_log_header, cef_log);
                raw_alert += 1;
                let data = {};
                data['CreateTime'] = cef_log[0].split(' localhost ')[0].split(' 127.0.0.1 ')[0].split('streamer.go')[0];
                data['Summary'] = cef_log_header[4];
                if (summary.includes('XDR Detection Summary Event')) {
                    data['IPv4Addresses'] = matches.ipv4Addresses;
                    data['Users'] = matches.users;
                    data['DomainNames'] = matches.domainNames;
                    data['SHA256'] = matches.sha256Hashes;
                    data['tactics'] = matches.tactics;
                    data['techniques'] = matches.techniques;
                } else {
                    data['HostName'] = matches.dhost ? matches.dhost : matches.dvchost;
                    data['HostIp'] = matches.dst;
                    data['UserName'] = matches.duser;
                    data['FilePath'] = matches.filePath;
                    data['Command'] = matches.cs5;
                    data['fileHash'] = matches.fileHash;
                    data['Msg'] = matches.msg;
                    data['CSLink'] = matches.cs6 ? matches.cs6 : matches.cs1;
                    data['tactic'] = matches.tactic;
                    data['technique'] = matches.technique;
                }
                console.log('===', data);
                acc.push(data);
                return acc;
            } catch (error) {
                console.error(`Error: ${error.message}`);
            }
        }, []);
        return alertInfo;
    }

    const alertInfo = parseCefLog(rawLog);
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        for (const info of alertInfo) {
            const { Summary } = info;
            let desc = `Observed ${Summary}\n`;
            Object.entries(info).forEach(([index, value]) => {
                if (value !== undefined && index != 'Summary' && index != 'CSLink' && !value.includes('CEF')) {
                    desc += `${index}: ${value}\n`;
                }
            });
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    function openCS() {
        let CSURL = '';
        let cs_url = [];
        for (const info of alertInfo) {
            const { CSLink } = info;
            if (CSLink && !cs_url.includes(CSLink)) {
                CSURL += `${CSLink.replace('hXXps', 'https').replace(/[\[\]]/g, '')}<br><br>`;
            }
            cs_url.push(CSLink);
        }
        showFlag('info', 'CS URL:', `${CSURL}`, 'manual');
    }
    addButton('generateDescription', 'Description', generateDescription);
    addButton('openCS', 'CS', openCS);
}

function SophosAlertHandler(...kwargs) {
    let { rawLog, summary } = kwargs[0];
    var raw_alert = 0;
    const num_alert = $('#customfield_10300-val').text().trim();
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                const { sophos, logsource } = JSON.parse(log);
                raw_alert += 1;
                let hmpa = sophos?.data?.hmpa_exploit;

                let result = {
                    'createtime': sophos.rt.split('.')[0] + 'Z',
                    'Host': sophos.dhost,
                    'Host_ip': sophos?.source_info?.ip || sophos?.data?.source_info?.ip || '',
                    'User': sophos.suser,
                    'alertID': sophos.id,
                    'logsource': logsource,
                    'description': sophos.name,
                    'threat_status': sophos?.data?.threat_status ? sophos.data.threat_status : undefined,
                    'SHA256': sophos.appSha256,
                    'Filename': sophos?.data?.fileName ? sophos.data.fileName : undefined,
                    'Processname': sophos?.data?.processName ? sophos.data.processName : undefined,
                    'Process': sophos?.data?.process ? sophos.data.process : undefined,
                    'Clean Up Result': sophos?.core_remedy_items?.items[0]?.result
                };
                if (hmpa) {
                    let details = hmpa.details.replace(/\n\n/g, '\n');
                    console.log('===', details);
                    result['Details'] = '\n###' + details + '###';
                }
                acc.push(result);
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            let desc = `Observed ${summary.split(']').at(-1)}\n`;
            let exclude = ['logsource', 'alertID', 'alertExtraInfo'];
            Object.entries(info).forEach(([index, value]) => {
                if (value !== undefined && value !== ' ' && !exclude.includes(index)) {
                    if (index == 'createtime') {
                        desc += `createtime(<span class="red_highlight">GMT</span>): ${value}\n`;
                    } else {
                        desc += `${index}: ${value}\n`;
                    }
                }
            });
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    function openSophos() {
        let searchID = '';
        for (const info of alertInfo) {
            const { Host, alertID, logsource } = info;
            if (alertID || Host) {
                searchID += `<strong>[${logsource}] ${Host}</strong>:<br>${alertID}<br><br>`;
            }
        }
        showFlag('info', 'Host and Alert ID', `${searchID}`, 'manual');
        GM_openInTab('https://cloud.sophos.com/manage/enterprise/alerts-list', {
            active: false, // 设置为 false，以在后台打开，不激活新标签页
            insert: true // 设置为 true，将新标签页插入到当前标签页之后
        });
    }

    addButton('generateDescription', 'Description', generateDescription);
    addButton('openSophos', 'Open Sophos', openSophos);
}

function SpemAlertHandler(...kwargs) {
    const { rawLog, summary } = kwargs[0];

    function parseLog(rawLog) {
        let logObject = {};
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                logArray = log.split(',');
                logArray[10] = 'Action:' + logArray[10];
                for (const item of logArray) {
                    const trimmed = item.trim();
                    // 排除以单字母盘符+斜杠开头的路径（如 c:\ 或 C:/）
                    const match = trimmed.match(/^(?![a-zA-Z]:[\\\/])([^:]+):\s*(.*)$/);

                    if (match) {
                        logObject[match[1].trim()] = match[2].trim();
                    } else if (trimmed) {
                        // 没有 Key 的纯路径字段，可单独保存
                        logObject['FilePath'] = trimmed;
                    }
                }
                console.log('===', logObject);
                acc.push({
                    'Summary': logObject['Event Description'] !== undefined ? logObject['Event Description'] : summary,
                    'time': logObject['Begin'],
                    'Event time': logObject['Event time'],
                    'Computer name': logObject['Computer name'],
                    'User Name': logObject['User Name'],
                    'Local Host IP': logObject['Local Host IP'],
                    'Local Port': logObject['Local Port'],
                    'Remote Host IP': logObject['Remote Host IP'],
                    'Remote Port': logObject['Remote Port'],
                    'Application': logObject['Application'],
                    'Intrusion URL': logObject['Intrusion URL'],
                    'Action': logObject['Action'],
                    'Application hash': logObject['Application hash'],
                    'Application name': logObject['Application name'],
                    'Application type': logObject['Application type'],
                    'Attack Chain Mitigation Detection': logObject['Attack Chain Mitigation Detection'],
                    'IP Address': logObject['IP Address'],
                    'Allowed application reason': logObject['Allowed application reason'],
                    'FilePath': logObject['FilePath']
                });
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);

    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            let desc = `Observed ${info['Summary']}\n`;
            Object.entries(info).forEach(([index, value]) => {
                if (value !== undefined && value !== ' ' && index != 'Summary') {
                    desc += `${index}: ${value}\n`;
                }
            });
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function AwsAlertHandler(...kwargs) {
    const { rawLog, summary } = kwargs[0];
    var raw_alert = 0;
    const DecoderName = $('#customfield_10807-val').text().trim().toLowerCase();
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                const { aws } = JSON.parse(log);
                if (
                    DecoderName == 'aws-f5-waf' ||
                    summary.toLowerCase().includes('excessive web attack attempt with access denied')
                ) {
                    acc.push({
                        EventTime: aws?.time.split('.')[0],
                        method: aws?.method,
                        domain: aws?.domain,
                        req_path: aws?.req_path,
                        src_ip: aws?.src_ip,
                        src_port: aws?.src_port,
                        dst_ip: aws?.dst_ip,
                        dst_port: aws?.dst_port,
                        rsp_code: aws?.rsp_code,
                        response_flags: aws?.response_flags,
                        user_agent: aws?.user_agent,
                        recommended_action: aws?.recommended_action
                    });
                    return acc;
                }
                if (DecoderName == 'aws-guardduty') {
                    let EventTime = aws.service.eventFirstSeen.split('.')[0] + 'Z';
                    const action = aws.service.action;
                    let alert = {};
                    alert['EventTime'] = EventTime;
                    alert['title'] = aws.title;
                    if (aws.resource.instanceDetails) {
                        alert['instanceId'] = aws.resource.instanceDetails.instanceId;
                        alert['instanceType'] = aws.resource.instanceDetails.instanceType;
                        alert['instanceState'] = aws.resource.instanceDetails.instanceState;
                    }
                    if (action && action.actionType == 'AWS_API_CALL') {
                        alert['actionType'] = action.actionType;
                        alert['Api_Name'] = action?.awsApiCallAction?.api;
                        alert['userName'] = aws?.resource?.accessKeyDetails?.userName;
                        alert['RemoteIP'] = action?.awsApiCallAction?.remoteIpDetails?.ipAddressV4;
                        alert['RemoteIP_country'] = action?.awsApiCallAction?.remoteIpDetails?.country.countryName;
                    } else if (action && action.actionType == 'KUBERNETES_API_CALL') {
                        alert['actionType'] = action.actionType;
                        alert['userName'] = aws?.resource?.accessKeyDetails?.userName;
                        alert['sourceIPs'] = action?.kubernetesApiCallAction?.sourceIPs;
                        alert['requestUri'] = action?.kubernetesApiCallAction?.requestUri;
                    } else if (action && action.actionType == 'PORT_PROBE') {
                        alert['actionType'] = action.actionType;
                        alert['localPort'] = action?.portProbeAction?.portProbeDetails.localPortDetails.port;
                        alert['RemoteIP'] = action?.portProbeAction?.portProbeDetails.remoteIpDetails.ipAddressV4;
                        alert['RemoteIP_country'] =
                            action?.portProbeAction?.portProbeDetails.remoteIpDetails.country.countryName;
                    } else if (action && action.actionType == 'NETWORK_CONNECTION') {
                        alert['actionType'] = action.actionType;
                        alert['localIp'] = action?.networkConnectionAction?.localIpDetails.ipAddressV4;
                        alert['localPortDetails'] = action?.networkConnectionAction?.localPortDetails.port;
                        alert['remoteIp'] = action?.networkConnectionAction?.remoteIpDetails.ipAddressV4;
                        alert['remotePortDetails'] = action?.networkConnectionAction?.remotePortDetails.port;
                        alert['instanceId'] = aws?.resource?.instanceDetails?.instanceId;
                        alert['platform'] = aws?.resource?.instanceDetails?.platform;
                        alert['remoteIpcountryName'] =
                            action?.networkConnectionAction?.remoteIpDetails?.country?.countryName;
                    } else if (aws.service.featureName == 'RuntimeMonitoring') {
                        console.log('===', aws.service);
                        let process = aws.service.runtimeDetails.process;
                        let data = {};
                        const uniqueSet = new Set();
                        if (Array.isArray(process.lineage)) {
                            process.lineage.forEach((item) => {
                                console.log('===', item);
                                if (!data['lineage']) {
                                    data['lineage'] = [];
                                }
                                const key = `${item.executablePath}-${item.userid}`;
                                if (uniqueSet.has(key)) return false;
                                uniqueSet.add(key);
                                data['lineage'].push({
                                    executablePath: item['executablePath'],
                                    name: item['name'],
                                    userid: item['userId']
                                });
                            });
                        } else {
                            data['lineage'] = [];
                            let lineage = process.lineage;
                            data['lineage'].push({
                                executablePath: lineage['executablePath'],
                                name: lineage['name'],
                                userid: lineage['userId']
                            });
                        }
                        alert['accountId'] = aws?.accountId;
                        alert['resourceType'] = aws?.resource?.resourceType;
                        alert['instanceId'] = aws?.resource?.instanceDetails?.instanceId;
                        alert['instanceType'] = aws?.resource?.instanceDetails?.instanceType;
                        alert['user'] = process.user;
                        alert['pwd'] = process.pwd;
                        alert['lineage'] = data['lineage'];
                    }
                    alert['Description'] = aws.description;
                    acc.push(alert);
                } else if (summary.toLowerCase().includes('multiple sms request for same source ip')) {
                    let headers = aws.logEvents.message.httpRequest.headers;
                    let host, content;
                    headers.forEach((item) => {
                        if (item.name === 'host') {
                            host = item.value;
                        }
                        if (item.name == 'content-type') {
                            content = item.value;
                        }
                    });
                    let httpRequest = aws.logEvents.message.httpRequest;
                    const headersDict = httpRequest.headers.reduce((dict, item) => {
                        dict[item.name] = item.value;
                        return dict;
                    }, {});
                    acc.push({
                        'log_file': aws.log_info.log_file,
                        'clientIp': httpRequest.clientIp,
                        'httpMethod': httpRequest.httpMethod,
                        'uri': httpRequest.uri,
                        'Ali-Swift-Log-Host': headersDict['Ali-Swift-Log-Host'],
                        'X-Forwarded-For': headersDict['X-Forwarded-For'],
                        'X-Middleware-Subrequest': headersDict['X-Middleware-Subrequest'],
                        'cookie': headersDict['cookie'],
                        'referer': headersDict['referer'],
                        'user-agent': headersDict['user-agent'],
                        'host': host,
                        'content_type': content
                    });
                } else if (DecoderName.includes('aws-cloudfront')) {
                    acc.push({
                        EventTime: `${aws?.date} ${aws?.time}`,
                        Host: aws?.cs_Host,
                        uri: aws?.cs_uri_stem,
                        method: aws?.cs_method,
                        protocol: aws?.cs_protocol,
                        srcip: aws?.c_ip,
                        status: aws?.sc_status,
                        Referer: aws?.cs_Referer,
                        User_Agent: aws?.cs_User_Agent,
                        bytes: aws?.sc_bytes
                    });
                } else if (aws.source == 'waf') {
                    acc.push({
                        'EventTime': formatCurrentDateTime(aws?.timestamp, 'xxx'),
                        'action': aws?.action || aws?.action,
                        'clientIp': aws?.httpRequest.clientIp,
                        'country': aws?.httpRequest.country,
                        'uri': aws?.httpRequest.uri,
                        'args': aws?.httpRequest.args,
                        'host': aws?.httpRequest.host,
                        'User-Agent': Array.isArray(aws?.httpRequest?.headers)
                            ? aws.httpRequest.headers.find((h) => h.name.toLowerCase() === 'user-agent')?.value
                            : Object.entries(aws?.httpRequest?.headers || {}).find(
                                  ([k]) => k.toLowerCase() === 'user-agent'
                              )?.[1],
                        'Referer': Array.isArray(aws?.httpRequest?.headers)
                            ? aws.httpRequest.headers.find((h) => h.name.toLowerCase() === 'referer')?.value
                            : Object.entries(aws?.httpRequest?.headers || {}).find(
                                  ([k]) => k.toLowerCase() === 'referer'
                              )?.[1],
                        'X-Forwarded-For(real-srcip)': Array.isArray(aws?.httpRequest?.headers)
                            ? aws.httpRequest.headers.find((h) => h.name.toLowerCase() === 'x-forwarded-for')?.value
                            : Object.entries(aws?.httpRequest?.headers || {}).find(
                                  ([k]) => k.toLowerCase() === 'x-forwarded-for'
                              )?.[1],
                        'webaclId': aws?.webaclId
                    });
                } else {
                    let accessKeyId = aws?.userIdentity?.accessKeyId;
                    if (accessKeyId) {
                        accessKeyId = accessKeyId.slice(0, 5) + '*'.repeat(accessKeyId.length - 5);
                    }
                    acc.push({
                        EventTime: aws?.eventTime,
                        EventName: aws?.eventName,
                        SourceIP: aws?.sourceIPAddress || aws?.internal_ip,
                        ExternalIP: aws?.external_ip,
                        Domain: aws?.domain,
                        User: aws?.userIdentity?.arn,
                        accessKeyId: accessKeyId,
                        UserAgent: aws?.userAgent,
                        PrincipalId: aws?.userIdentity?.principalId,
                        Result: aws?.errorCode,
                        QueryType: aws?.query_type,
                        Action: aws?.action,
                        requestParameters: JSON.stringify(aws?.requestParameters),
                        responseElements: JSON.stringify(aws?.responseElements)
                    });
                }
                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        for (const info of alertInfo) {
            let desc = '';
            console.log('===info', info);
            if (DecoderName == 'aws-guardduty') {
                desc = `Observed ${info.title}\n`;
            } else {
                desc = `Observed ${summary.split(']')[1]}\n`;
            }
            Object.entries(info).forEach(([index, value]) => {
                if (Array.isArray(info[index])) {
                    desc += `${index}: ${info[index]}\n`;
                    // info[index].forEach((item) => {
                    //     desc += '\n';
                    //     for (let subKey in item) {
                    //         if (item.hasOwnProperty(subKey) && item[subKey] !== '') {
                    //             console.log('===', subKey, item[subKey]);
                    //             desc += `${subKey}: ${item[subKey]}\n`;
                    //         }
                    //     }
                    // });
                } else if (
                    value !== undefined &&
                    value !== ' ' &&
                    index != 'Summary' &&
                    index != 'title' &&
                    value !== '' &&
                    value !== 'REDACTED'
                ) {
                    if (index == 'EventTime') {
                        desc += `EventTime(<span class="red_highlight">GMT</span>): ${value}\n`;
                    } else {
                        desc += `${index}: ${value}\n`;
                    }
                }
            });
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function AzureAlertHandler(...kwargs) {
    const { rawLog, summary } = kwargs[0];

    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const { eventhub, azure } = JSON.parse(log);
                const { ExtendedProperties, Entities } = eventhub;
                let entities = {};
                if (Entities) {
                    Entities.forEach(function (entity) {
                        if (entity.Type === 'host') {
                            entities['host'] = entity['HostName'];
                        }
                        if (entity.Type === 'network-connection') {
                            entities['SourceIP'] = entity['SourceAddress']['Address'];
                        }
                    });
                }
                acc.push({
                    AlertType: eventhub['AlertType'],
                    StartTimeUtc: eventhub['StartTimeUtc'],
                    timeStamp: eventhub['timeStamp'] || eventhub['time'],
                    Severity: eventhub['Severity'],
                    Intent: eventhub['Intent'],
                    Description: eventhub['Description'],
                    summary: azure['ThreatDescription'] || eventhub['AlertDisplayName'],
                    Protocol: azure['Protocol'],
                    clientIp: azure['clientIp'],
                    SourceIP: azure['SourceIp'] || azure['sourceIPAddress'],
                    SourcePort: azure['SourcePort'],
                    DestinationIp: azure['DestinationIp'],
                    DestinationPort: azure['DestinationPort'],
                    URL: azure['Url'],
                    Action: azure['Action'],
                    requestParams: azure['requestParams'],
                    response: azure['response'],
                    Host: eventhub['Host'],
                    identity: eventhub['identity'],
                    operationName: eventhub['operationName'],
                    resourceId: eventhub['resourceId'],
                    ExtendedProperties: JSON.stringify(ExtendedProperties, null, 4),
                    ...entities,
                    alerturi: eventhub['AlertUri'],
                    clientIP: azure['clientIP'],
                    instanceId: azure['instanceId'],
                    requestUri: azure['requestUri'],
                    requestQuery: azure['requestQuery'],
                    userAgent: azure['userAgent'],
                    httpStatus: azure['httpStatus'],
                    hostname: azure['hostname'],
                    originalHost: azure['originalHost'],
                    engine: azure['engine'],
                    message: azure['message']
                });
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            let desc = `Observed ${info.summary}\n`;
            if (!info.summary) {
                desc = `Observed ${summary}\n`;
            }
            Object.entries(info).forEach(([index, value]) => {
                if (value !== undefined && value !== '' && index !== 'summary') {
                    if (index == 'StartTimeUtc') {
                        desc += `StartTimeUtc(<span class="red_highlight">GMT</span>): ${value.split('.')[0]}\n`;
                    } else if (index == 'timeStamp') {
                        desc += `timeStamp(<span class="red_highlight">GMT</span>): ${value.split('+')[0]}\n`;
                    } else {
                        desc += `${index}: ${value}\n`;
                    }
                }
            });
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    function openAzure() {
        let AzureURL = '';
        for (const info of alertInfo) {
            const { alerturi } = info;
            if (alerturi) {
                AzureURL += `${alerturi.replace('hXXps', 'https').replace(/\[|\]/g, '')}<br><br>`;
            }
        }
        showFlag('info', 'Azure URL:', `${AzureURL}`, 'manual');
    }

    addButton('generateDescription', 'Description', generateDescription);
    addButton('openAzure', 'Azure', openAzure);
}

function paloaltoAlertHandler(...kwargs) {
    const { rawLog, summary } = kwargs[0];
    var raw_alert = 0;
    const num_alert = $('#customfield_10300-val').text().trim();
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                let logArray = log.split(',');
                console.log('===', logArray);
                let logType = logArray[3];
                if (logType == 'GLOBALPROTECT') {
                    acc.push({
                        'Createtime': logArray[1],
                        'src ip': logArray[15],
                        'user': logArray[12]
                    });
                }
                if (logType == 'TRAFFIC') {
                    acc.push({
                        'Createtime': logArray[1],
                        'Summary': summary.split(']')[1],
                        'Source IP': logArray[7],
                        'Destination IP': logArray[8],
                        'Destination Port': logArray[25],
                        'Destination Location': logArray[42] != 0 ? logArray[42] : logArray[39],
                        'action': logArray[30]
                    });
                }
                if (logType == 'THREAT') {
                    let really = false,
                        malware_potential = [];
                    for (let i = 0; i < logArray.length; i++) {
                        if (logArray[i].includes('"') && i > 100) {
                            if (really) {
                                malware_potential.push(logArray[i]);
                            }
                            really = !really;
                        }
                        if (really) {
                            malware_potential.push(logArray[i]);
                        }
                    }
                    let vt_url = 'https://www.virustotal.com/gui/search/' + logArray[31].replace('"', '').split('/')[0];
                    let description = `</br>Timestamp: ${logArray[1]}</br>
Device: ${logArray[59]}</br>
Log Details:
    <ul><li>Event Time: ${logArray[1]}</li>
    <li>Log ID: ${logArray[2]}</li>
    <li>Type: ${logArray[3]}(${logArray[4]})</li>
    <li>Severity: ${logArray[34]}</li>
    <li>Rule Triggered: ${logArray[11]}</li>
    <li>Vulnerability: ${logArray[32]}</li>
    <li>Threat ID: ${logArray[34]}</li></ul>
Network Information:
    <ul><li>Source IP: ${logArray[7]}</li>
    <li>Destination IP: ${logArray[8]}</li>
    <li>URL/filename : ${logArray[31]}</li>
    <li>VT : <a href="${vt_url}">${vt_url}</a></li>
    <li>Source Zone: ${logArray[16]}</li>
    <li>Destination Zone: ${logArray[17]}</li>
    <li>Ingress Interface: ${logArray[18]}</li>
    <li>Egress Interface: ${logArray[19]}</li></ul>
Traffic Details:
    <ul><li>Protocol: ${logArray[29]}</li>
    <li>action: ${logArray[30]}</li>
    <li>Application: ${logArray[14]}</li>
    <li>Direction: ${logArray[35]}</li>
    <li>Session ID: ${logArray[36]}</li></ul>
Vulnerability Information:</br>
    <ul><li>Exploit Type: ${logArray[69]}</li>
    <li>Attack Vector: ${logArray[111]}</li>
    <li>Affected Technology: ${logArray[112]},${logArray[113]}</li>
    <li>Malware Potential:${malware_potential}</li></ul>`;
                    if (logArray[32].includes('Email Link')) {
                        let email_info = `
Email Link Information:</br>
    <ul><li>Sender: ${logArray[50]}</li>
    <li>Target recipients: ${logArray[52]}</li>
    <li>Malicious link: ${logArray[31]}</li>
    <li>Subject:${logArray[51]}</li></ul>`;
                        description += email_info;
                    }
                    raw_alert += 1;
                    acc.push(description);
                }
            } catch (error) {
                console.error(`Error:${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        for (const info of alertInfo) {
            let arr = summary.split(']');
            let desc = `Observed ${arr[arr.length - 1]}\n`;
            if (typeof info == 'string') {
                desc += info;
            } else {
                Object.entries(info).forEach(([index, value]) => {
                    if (value !== undefined && value !== '' && index !== 'Summary') {
                        desc += `${index}: ${value}\n`;
                    }
                });
            }

            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function AzureGraphAlertHandler(...kwargs) {
    const { summary, rawLog } = kwargs[0];
    var raw_alert = 0;
    if (summary.toLowerCase().includes('o365 login from malware-ip')) {
        return;
    }
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const { azure } = JSON.parse(log);
                let properties = {};
                raw_alert += 1;
                if (azure.targetResources) {
                    for (const resource of azure.targetResources) {
                        if (summary.toLowerCase().includes('conditional access policy updated')) {
                            const { initiatedBy, targetResources, activityDateTime, activityDisplayName, result } =
                                azure;

                            const alertExtraInfo = {
                                userPrincipalName: initiatedBy?.user?.userPrincipalName
                                    ? initiatedBy?.user?.userPrincipalName
                                    : undefined,
                                displayName: targetResources[0]?.displayName
                                    ? targetResources[0]?.displayName
                                    : undefined,
                                activityDateTime: activityDateTime ? activityDateTime : undefined,
                                activityDisplayName: activityDisplayName ? activityDisplayName : undefined,
                                ipAddress: initiatedBy?.user?.ipAddress ? initiatedBy?.user?.ipAddress : undefined,
                                result: result ? result : undefined
                            };
                            acc.push({ alertExtraInfo });
                        } else {
                            if (resource.type == 'User') {
                                const resourceProperties = { TargetUser: resource.userPrincipalName };
                                properties = { ...properties, ...resourceProperties };
                            }
                            for (const prop of resource.modifiedProperties) {
                                properties = { ...properties, [prop['displayName']]: prop['newValue'] };
                            }
                            const activityDateTime = azure.activityDateTime.split('.')[0] + 'Z';
                            acc.push({
                                activityDateTime: activityDateTime,
                                AppDisplayName: azure?.appDisplayName || azure?.initiatedBy?.app?.displayName,
                                SourceUser: azure?.userPrincipalName || azure?.initiatedBy?.user?.userPrincipalName,
                                IpAddress: azure?.ipAddress || azure?.initiatedBy?.user?.ipAddress,
                                Location:
                                    azure?.location?.countryOrRegion && azure?.location?.state && azure?.location?.city
                                        ? `${azure?.location?.countryOrRegion}\\${azure?.location?.state}\\${azure?.location?.city}`
                                        : undefined,
                                ...properties,
                                Result: azure?.status?.failureReason || azure.result,
                                AdditionalInfo: azure?.additionalDetails[0]?.value
                                    ? azure?.additionalDetails[0]?.value
                                    : undefined
                            });
                        }
                    }
                } else {
                    const activityDateTime = azure.createdDateTime;
                    acc.push({
                        activityDateTime: activityDateTime,
                        AppDisplayName: azure?.appDisplayName || azure?.initiatedBy?.app?.displayName,
                        clientAppUsed: azure?.clientAppUsed || azure?.initiatedBy?.app?.clientAppUsed,
                        SourceUser: azure?.userPrincipalName || azure?.initiatedBy?.user?.userPrincipalName,
                        IpAddress: azure?.ipAddress || azure?.initiatedBy?.user?.ipAddress,
                        Location:
                            azure?.location?.countryOrRegion && azure?.location?.state && azure?.location?.city
                                ? `${azure?.location?.countryOrRegion}\\${azure?.location?.state}\\${azure?.location?.city}`
                                : undefined,
                        ...properties,
                        DeviceName: azure.deviceDetail.displayName || undefined,
                        OS_browser: `${azure.deviceDetail.operatingSystem}\\${azure.deviceDetail.browser}` || undefined,
                        failureReason: azure?.status?.failureReason || azure.result
                    });
                }
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        if (summary.toLowerCase().includes('conditional access policy updated')) {
            for (const info of alertInfo) {
                console.log(info['alertExtraInfo']['userPrincipalName']);
                let desc = `Observed  the user "${
                    info['alertExtraInfo']['userPrincipalName']
                }" was on (<span class="red_highlight">GMT</span>)${
                    info['alertExtraInfo']['activityDateTime'].split('.')[0]
                }Z Updated the conditional access policy "${info['alertExtraInfo']['displayName']}"\n\n`;
                for (const key in info.alertExtraInfo) {
                    if (Object.hasOwnProperty.call(info.alertExtraInfo, key)) {
                        const value = info.alertExtraInfo[key];
                        if (
                            value !== undefined &&
                            key != 'userPrincipalName' &&
                            key != 'displayName' &&
                            key != 'activityDateTime'
                        ) {
                            desc += `${key}: ${value}\n`;
                        }
                    }
                }
                desc += `\nIt is recommended that you verify that the user has permission to change the conditional access policy and that the action is a legitimate update known to the user. Thanks!\n`;
                alertDescriptions.push(desc);
            }
        } else {
            for (const info of alertInfo) {
                let desc = `Observed ${summary.split(']')[1]}\n`;
                console.log(info);
                for (const key in info) {
                    if (Object.hasOwnProperty.call(info, key)) {
                        const value = info[key];
                        if (value !== undefined && value !== '' && key != 'summary' && key != 'alerturi') {
                            if (key == 'activityDateTime') {
                                desc += `activityDateTime(<span class="red_highlight">GMT</span>): ${value}\n`;
                            } else {
                                desc += `${key}: ${value}\n`;
                            }
                        }
                    }
                }
                alertDescriptions.push(desc);
            }
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function ZscalerAlertHandler(...kwargs) {
    const { summary, rawLog, DecoderName } = kwargs[0];
    var raw_alert = 0;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                const jsonString = log.match(/{.*}/)[0];
                let json_alert = JSON.parse(jsonString);
                console.log('===', json_alert);
                if (DecoderName == 'zscaler-zpa-json') {
                    const { PrivateIP, PublicIP, Username, Customer, Hostname } = json_alert || {};
                    const alertInfo = {
                        Hostname: Hostname ? Hostname : undefined,
                        PublicIP: PublicIP ? PublicIP : undefined,
                        PrivateIP: PrivateIP ? PrivateIP : undefined,
                        Username: Username ? Username : undefined,
                        Customer: Customer ? Customer : undefined
                    };
                    acc.push(alertInfo);
                }
                if (DecoderName == 'zscaler-json') {
                    const {
                        time,
                        login,
                        proto,
                        eurl,
                        action,
                        appclass,
                        cip,
                        sip,
                        urlclass,
                        location,
                        ua,
                        respcode,
                        ereferer,
                        deviceowner,
                        devicehostname
                    } = json_alert?.event || {};
                    const alertInfo = Object.fromEntries(
                        Object.entries({
                            time,
                            devicehostname,
                            login,
                            deviceowner,
                            appclass,
                            urlclass,
                            cip,
                            sip,
                            action,
                            location,
                            proto,
                            eurl,
                            ereferer,
                            respcode,
                            ua
                        }).filter(([_, v]) => v !== undefined)
                    );
                    acc.push(alertInfo);
                }
                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);

    const alertDesc = new AlertHander(alertInfo, summary, raw_alert);
    alertDesc.addDescriptionButton('generateDescription', 'Description');
}

function PulseAlertHandler(...kwargs) {
    var { summary, rawLog } = kwargs[0];
    var raw_alert = 0;
    if (rawLog == '') {
        var rawLog = $('#customfield_10219-val').text().trim().split('\n');
    }
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.includes('PulseSecure')) {
                    var firstIndex = log.indexOf('PulseSecure:');
                    let time_text = '';
                    if (summary.toLowerCase().includes('suspicious geolocation ip login success')) {
                        time_text = log.toString().substr(0, firstIndex);
                    } else {
                        time_text = log.toString().substr(firstIndex + 13);
                        const first_bar = time_text.indexOf(':');
                        time_text = time_text.toString().substr(0, first_bar + 6);
                    }
                    const lastIndex = log.toString().lastIndexOf('Vendor)');
                    let alert_text = log
                        .toString()
                        .substr(lastIndex + 7)
                        .replace('[][] -', '');
                    const lastIndex_ = alert_text.toString().lastIndexOf(' - ');
                    alert_text = alert_text.substr(lastIndex_ + 2);
                    let first = log.indexOf('- ');
                    let second = log.indexOf(' - [');
                    let vpn_name = log.toString().substring(first + 2, second) + ' ';
                    const alert_content = '\n' + vpn_name + alert_text + ' On ' + time_text + '\n';
                    acc.push(alert_content);
                    raw_alert += 1;
                }
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        let desc = `Observed ${summary.split(']')[1]}\n`;
        desc += alertInfo;
        alertDescriptions.push(desc);
        const alertMsg = [...new Set(alertDescriptions)].join('\n'); //Can achieve automatic deduplication
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function Risky_Countries_AlertHandler(...kwargs) {
    var { summary, rawLog } = kwargs[0];
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const json_alert = JSON.parse(log);
                if (json_alert.hasOwnProperty('azure')) {
                    const {
                        createdDateTime,
                        userDisplayName,
                        userPrincipalName,
                        ipAddress,
                        appDisplayName,
                        deviceDetail,
                        status
                    } = json_alert['azure'];
                    const { failureReason, additionalDetails } = status;
                    const { displayName, operatingSystem } = deviceDetail;

                    const alertExtraInfo = {
                        CreationEventTime: createdDateTime ? createdDateTime : undefined,
                        userDisplayName: userDisplayName ? userDisplayName : undefined,
                        userPrincipalName: userPrincipalName ? userPrincipalName : undefined,
                        appDisplayName: appDisplayName ? appDisplayName : undefined,
                        ipAddress: ipAddress ? ipAddress : undefined,
                        operatingSystem: operatingSystem ? operatingSystem : undefined,
                        DeviceName: displayName ? displayName : 'N/A',
                        additionalDetails: additionalDetails ? additionalDetails : undefined,
                        failureReason: failureReason ? failureReason : undefined
                    };
                    acc.push({ alertExtraInfo });
                }
                if (json_alert.hasOwnProperty('office_365')) {
                    let alertExtraInfo;
                    let office_365 = json_alert['office_365'];
                    if (json_alert['office_365'].hasOwnProperty('Data')) {
                        console.log(JSON.parse(json_alert['office_365']['Data']));
                        let data = JSON.parse(json_alert['office_365']['Data']);
                        alertExtraInfo = {
                            CreationEventTime: data['wsrt'] ? data['wsrt'] : undefined,
                            Username: data['f3u'] ? data['f3u'] : undefined,
                            Workload: data['wl'] ? data['wl'] : undefined,
                            Reason: data['ad'] ? data['ad'] : undefined
                        };
                    } else if (
                        !json_alert['office_365'].hasOwnProperty('ClientIP') &&
                        !json_alert['office_365'].hasOwnProperty('ClientIPAddress')
                    ) {
                        let data = json_alert['office_365'];
                        alertExtraInfo = {
                            CreationEventTime: data['CreationTime'] ? data['CreationTime'] : undefined,
                            Operation: data['Operation'] ? data['Operation'] : undefined,
                            ResultStatus: data['ResultStatus'] ? data['ResultStatus'] : undefined,
                            UserId: data['UserId'] ? data['UserId'] : undefined,
                            Organization: data['OrganizationName'] ? data['OrganizationName'] : undefined,
                            LogonUserSid: data['LogonUserSid'] ? data['LogonUserSid'] : undefined,
                            ObjectId: data['ObjectId'] ? data['ObjectId'] : undefined,
                            UserKey: data['UserKey'] ? data['UserKey'] : undefined
                        };
                    } else {
                        const {
                            CreationTime,
                            Operation,
                            Workload,
                            ClientIP,
                            UserId,
                            ResultStatusDetail,
                            UserAgent,
                            ActorIpAddress,
                            ClientIPAddress,
                            Organization,
                            LogonUserSid,
                            DeviceProperties,
                            ResultStatus,
                            AffectedItems,
                            Folders,
                            ForwardingSmtpAddress,
                            AppPoolName,
                            ObjectId,
                            From,
                            MoveToFolder,
                            Parameters
                        } = json_alert['office_365'];
                        let devicename = '';
                        if (DeviceProperties) {
                            DeviceProperties.forEach((item) => {
                                if (item.Name === 'DisplayName') {
                                    devicename = item.Value;
                                }
                            });
                        }
                        let items = [];
                        if (AffectedItems) {
                            items = AffectedItems.map((item) => ({
                                subject: item.Subject,
                                InternetMessageId: item.InternetMessageId,
                                Path: item.ParentFolder.Path
                            }));
                        }
                        let FolderItems = Folders?.[0]?.['FolderItems'];
                        if (FolderItems) {
                            items = FolderItems.map((item) => ({
                                subject: item.Subject,
                                InternetMessageId: item.InternetMessageId
                            }));
                        }
                        const Parameters_dict = Object.fromEntries(
                            Parameters?.map((item) => [item.Name, item.Value]) ?? []
                        );
                        const unique = items.filter(
                            (item, index, self) =>
                                index === self.findIndex((t) => JSON.stringify(t) === JSON.stringify(item))
                        );
                        alertExtraInfo = {
                            CreationEventTime: CreationTime ? CreationTime : undefined,
                            Operation: Operation ? Operation : undefined,
                            Workload: Workload ? Workload : undefined,
                            AppPoolName: AppPoolName ? AppPoolName : undefined,
                            From: From ? From : undefined,
                            MoveToFolder: MoveToFolder ? MoveToFolder : undefined,
                            UserId: UserId ? UserId : undefined,
                            ClientIP: ClientIP ? ClientIP : undefined,
                            ClientIPAddress: ClientIPAddress ? ClientIPAddress : undefined,
                            Organization: Organization ? Organization : undefined,
                            LogonUserSid: LogonUserSid ? LogonUserSid : undefined,
                            ActorIpAddress: ActorIpAddress ? ActorIpAddress : undefined,
                            UserAgent: UserAgent ? UserAgent : undefined,
                            DeviceName: devicename ? devicename : 'N/A',
                            ForwardingSmtpAddress: ForwardingSmtpAddress ? ForwardingSmtpAddress : undefined,
                            ResultStatusDetail: ResultStatusDetail || undefined,
                            ResultStatus: ResultStatus || undefined,
                            ObjectId: ObjectId || undefined,
                            AffectedItem: unique || undefined,
                            ...Parameters_dict
                        };
                    }
                    const props = Array.isArray(office_365?.ModifiedProperties) ? office_365.ModifiedProperties : [];
                    const ModifiedProperties_parse = Object.fromEntries(
                        props.map((item) => [item.Name, `"${item.OldValue ?? ''}"-->"${item.NewValue ?? ''}"`])
                    );
                    alertExtraInfo = { ...alertExtraInfo, ...ModifiedProperties_parse };
                    acc.push({ alertExtraInfo });
                }
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);

    function generateDescription() {
        let title = $('#customfield_10302-val').text().trim();
        const alertDescriptions = [];
        for (const info of alertInfo) {
            let desc = `Observed ${title.split(':')[0]}\n`;
            for (const key in info.alertExtraInfo) {
                const value = info.alertExtraInfo?.[key];
                if (Array.isArray(value)) {
                    value.forEach((item) => {
                        Object.entries(item).forEach(([k, v]) => {
                            if (v !== undefined && v != '') {
                                if (k === 'InternetMessageId' && typeof v === 'string') {
                                    v = v.replace(/^</, '').replace(/>$/, '');
                                }
                                desc += `${k}: ${v}\n`;
                            }
                        });
                        desc += `\n`;
                    });
                } else {
                    if (value !== undefined && value !== 'N/A') {
                        if (key == 'CreationEventTime') {
                            desc += `CreationEventTime(<span class="red_highlight">GMT</span>): ${value}\n`;
                        } else {
                            desc += `${key}: ${value}\n`;
                        }
                    }
                }
            }
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function Agent_Disconnect_AlertHandler(...kwargs) {
    var { summary, rawLog } = kwargs[0];
    let LogSource = $('#customfield_10204-val').text().trim().split('\n');
    if (LogSource.length == 1 && LogSource[0] == '') {
        LogSource = $('#customfield_10854-val').text().trim().split('\n');
    }
    function parseLog(LogSource) {
        const alertInfo = LogSource.reduce((acc, log) => {
            try {
                log = log.replace(/\s/g, '');
                if (log == 'Show' || log == 'Hide' || log.length == 0) {
                    console.log('ss');
                } else {
                    acc.push(log);
                    console.log(log);
                }
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    let alertInfo = [...new Set(parseLog(LogSource))];
    function generateDescription() {
        const alertDescriptions = [];

        const lastindex = summary.lastIndexOf(']');
        let desc = `Observed ${summary.substr(lastindex + 1)}, kindly please help to check it.\n`;
        desc += `\nagent name:  ${alertInfo.join(',')}`;
        alertDescriptions.push(desc);
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    function openMDE() {
        let KQL = '';
        KQL += `name=${alertInfo.join(' or name=')} \n`;
        showFlag('info', 'KQL:', `${KQL}`, 'manual');
    }
    addButton('generateDescription', 'Description', generateDescription);
    addButton('openKQL', 'KQL', openMDE);
}

function AlicloudAlertHandler(...kwargs) {
    var { summary, rawLog, LogSourceDomain } = kwargs[0];
    var raw_alert = 0;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const BraceIndex = log.toString().indexOf('{');
                const lastBraceIndex = log.toString().lastIndexOf('}');
                if (BraceIndex !== -1) {
                    raw_alert += 1;
                    // Intercepts a substring from the beginning of the brace to the end of the string
                    json_text = log.toString().substr(BraceIndex, lastBraceIndex);
                    let time_1 = log.toString().substr(0, BraceIndex).split(' ');
                    let time = time_1.slice(time_1.length - 4, time_1.length - 2).join(' ');
                    time = time_1[0] + ' ' + time;
                    try {
                        const json_alert = JSON.parse(json_text);
                        let {
                            eventId,
                            uuid,
                            eventName,
                            resourceName,
                            sourceIpAddress,
                            userIdentity,
                            intranet_ip,
                            internet_ip,
                            instance_id,
                            extend_content,
                            detail,
                            requestParameters,
                            responseElements,
                            src_ip,
                            remote_addr,
                            status,
                            host,
                            http_referer,
                            http_user_agent,
                            upstream_addr,
                            request_path,
                            request_method,
                            request_uri
                        } = json_alert['alicloud'];
                        if (request_path == request_uri) {
                            request_uri = undefined;
                        }
                        let alertExtraInfo = {
                            createTime: time,
                            eventId: eventId ? eventId : undefined,
                            uuid: uuid ? uuid : undefined,
                            eventName: eventName ? eventName : undefined,
                            InstanceId: resourceName ? resourceName : undefined,
                            sourceIpAddress: sourceIpAddress ? sourceIpAddress : undefined,
                            userName: userIdentity?.userName ? userIdentity?.userName : undefined,
                            type: userIdentity?.type ? userIdentity?.type : undefined,
                            accessKeyId: userIdentity?.accessKeyId ? userIdentity?.accessKeyId : undefined,
                            accountId: userIdentity?.accountId ? userIdentity?.accountId : undefined,
                            principalId: userIdentity?.principalId ? userIdentity?.principalId : undefined,
                            internet_ip: internet_ip ? internet_ip : undefined,
                            intranet_ip: intranet_ip ? intranet_ip : undefined,
                            instance_id: instance_id ? instance_id : undefined,
                            extend_content: extend_content ? extend_content : undefined,
                            responseElements: responseElements ? JSON.stringify(responseElements) : undefined,
                            src_ip: src_ip ? src_ip : undefined,
                            remote_addr: remote_addr ? remote_addr : undefined,
                            status: status ? status : undefined,
                            host: host ? host : undefined,
                            http_referer: http_referer ? http_referer : undefined,
                            http_user_agent: http_user_agent ? http_user_agent : undefined,
                            upstream_addr: upstream_addr ? upstream_addr : undefined,
                            request_path: request_path ? request_path : undefined,
                            request_method: request_method ? request_method : undefined,
                            request_uri: request_uri ? request_uri : undefined
                        };
                        if (detail != undefined) {
                            detail = JSON.parse(detail);
                            alertExtraInfo = Object.assign({}, alertExtraInfo, detail);
                        }
                        if (requestParameters != undefined) {
                            alertExtraInfo = Object.assign({}, alertExtraInfo, requestParameters);
                        }
                        let LogSource = $('#customfield_10204-val').text().trim();
                        if (LogSource.includes('Hide')) {
                            let results = LogSource.split('\n')
                                .map((line) => line.trim()) // 去除每行首尾空格
                                .filter((line) => line.startsWith('alicloud-')); // 筛选以 alicloud- 开头的行
                            // 3. 去重并清洗多余尾随字符（如 "alicloud-cn-ddos "）
                            LogSource = [...new Set(results.map((item) => item.split(/\s+/)[0]))];
                        }
                        alertExtraInfo['Logsource'] = LogSource;
                        acc.push({ alertExtraInfo });
                    } catch (error) {
                        console.log('Unable to parse JSON data, handling exception: ' + error);
                    }
                }
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    const cachedMappingContent = GM_getValue('cachedMappingContent', null);
    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            const lastindex = summary.lastIndexOf(']');
            let desc = ``;
            if (LogSourceDomain == cachedMappingContent['kka']) {
                desc = `观察到 ${summary.substr(lastindex + 1)}\n`;
            } else {
                desc = `Observed ${summary.substr(lastindex + 1)}\n`;
            }
            for (const key in info.alertExtraInfo) {
                if (Object.hasOwnProperty.call(info.alertExtraInfo, key)) {
                    const value = info.alertExtraInfo[key];
                    if (value !== undefined) {
                        desc += `${key}: ${value}\n`;
                    }
                }
            }
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function DstAlertHandler(...kwargs) {
    var rawLog = $('#field-customfield_10904').text().trim().split('\n');
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const json_alert = JSON.parse(log);
                const { system, eventdata } = json_alert['win'];
                const alertExtraInfo = {
                    computer: system?.computer ? system?.computer : undefined,
                    commandLine: eventdata?.commandLine ? eventdata?.commandLine : undefined
                };
                acc.push({ alertExtraInfo });
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            let desc = ``;
            for (const key in info.alertExtraInfo) {
                if (Object.hasOwnProperty.call(info.alertExtraInfo, key)) {
                    const value = info.alertExtraInfo[key];
                    if (value !== undefined) {
                        desc += `${key}: ${value}\n`;
                    }
                }
            }
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function ThreatMatrixAlertHandler(...kwargs) {
    var { summary, rawLog } = kwargs[0];
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const json_alert = JSON.parse(log);
                console.log(json_alert['threatmatrix']);
                const {
                    account_telephone,
                    account_login,
                    application_name,
                    customer_event_type,
                    input_ip_address,
                    event_datetime,
                    input_ip_city,
                    input_ip_geo,
                    input_ip_isp,
                    input_ip_organization,
                    policy,
                    tmx_risk_rating,
                    request_result
                } = json_alert['threatmatrix'];
                const alertExtraInfo = {
                    account_telephone: account_telephone ? account_telephone : undefined,
                    account_login: account_login ? account_login : undefined,
                    application_name: application_name ? application_name : undefined,
                    customer_event_type: customer_event_type ? customer_event_type : undefined,
                    input_ip_address: input_ip_address ? input_ip_address : undefined,
                    input_ip_city: input_ip_city ? input_ip_city : undefined,
                    input_ip_geo: input_ip_geo ? input_ip_geo : undefined,
                    input_ip_isp: input_ip_isp ? input_ip_isp : undefined,
                    input_ip_organization: input_ip_organization ? input_ip_organization : undefined,
                    policy: policy ? policy : undefined,
                    tmx_risk_rating: tmx_risk_rating ? tmx_risk_rating : undefined,
                    request_result: request_result ? request_result : undefined,
                    event_datetime: event_datetime ? event_datetime.split('.')[0] : undefined
                };
                acc.push({ alertExtraInfo });
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            const lastindex = summary.lastIndexOf(']');
            let desc = `Observed ${summary.substr(lastindex + 1)}\n`;
            for (const key in info.alertExtraInfo) {
                if (Object.hasOwnProperty.call(info.alertExtraInfo, key)) {
                    const value = info.alertExtraInfo[key];
                    if (value !== undefined) {
                        desc += `${key}: ${value}\n`;
                    }
                }
            }
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    addButton('generateDescription', 'Description', generateDescription);
}

function DarktraceAlertHandler(...kwargs) {
    var { summary, rawLog } = kwargs[0];
    var raw_alert = 0;
    var breach_Url;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const BraceIndex = log.toString().indexOf('{');
                const lastBraceIndex = log.toString().lastIndexOf('}');
                if (BraceIndex !== -1) {
                    raw_alert += 1;
                    // Intercepts a substring from the beginning of the brace to the end of the string
                    json_text = log.toString().substr(BraceIndex, lastBraceIndex);
                    const json_alert = JSON.parse(json_text);
                    let alertExtraInfo = {},
                        Resource_paths = [];
                    breach_Url = json_alert['breachUrl'] + '<br>' + json_alert['incidentEventUrl'];
                    if (json_alert.hasOwnProperty('model')) {
                        const { device, triggeredComponents, model } = json_alert;
                        let User_agent = '',
                            Message;
                        alertExtraInfo = {
                            AlertTime: formatCurrentDateTime(json_alert.creationTime, 'darktrace-json'),
                            hostname: device?.hostname ? device?.hostname : undefined,
                            ip: device?.ip ? device?.ip : undefined,
                            credentials: device?.credentials ? device?.credentials : undefined,
                            subnetlabel: device?.ips ? device?.ips[0].subnetlabel : undefined,
                            typename: device?.typename ? device?.typename : undefined,
                            User_agent: User_agent ? User_agent : undefined,
                            saas_info: device?.customFields?.saasinfo
                                ? device.customFields.saasinfo.saas_info
                                : undefined,
                            Message: Message ? Message : undefined,
                            description: model?.description ? model?.description.replace(/\\\n/g, ' ') : undefined
                        };
                        triggeredComponents[0]['triggeredFilters'].forEach((item) => {
                            if (item['filterType'] == 'User agent' && item['id'] == 'O') {
                                User_agent = item['arguments']['value'];
                                console.log('value', item['arguments']['value']);
                            } else if (item['id'] == 'C') {
                                Message = item['trigger']['value'];
                            } else if (
                                item['filterType'].includes('IP') ||
                                item['filterType'] == 'Resource Location' ||
                                item['filterType'] == 'Event' ||
                                item['filterType'] == 'Connection hostname'
                            ) {
                                alertExtraInfo[item['filterType']] = item['trigger']['value'];
                            }
                        });
                    } else {
                        const { summary, breachDevices, details } = json_alert;
                        let values;
                        alertExtraInfo = {
                            AlertTime: formatCurrentDateTime(json_alert.createdAt, 'darktrace-json'),
                            hostname: breachDevices[0]?.hostname ? breachDevices[0]?.hostname : undefined,
                            host_ip: breachDevices[0]?.ip ? breachDevices[0]?.ip : undefined,
                            summary: summary ? summary : undefined
                        };
                        details.forEach((item) => {
                            if (item[0].header == 'Endpoint Details') {
                                values = item[0].contents[0].values;
                                item[0].contents.forEach((i) => {
                                    if (i.key == 'IP addresses associated with hostnames') {
                                        console.log(i);
                                        alertExtraInfo[i.type] = JSON.stringify(i.values);
                                    }
                                });
                            }
                            item.forEach((ii) => {
                                alertExtraInfo[ii.header] = '--->';
                                if (
                                    ii.header == 'Activity Details' ||
                                    ii.header == 'Details of Accessing Users' ||
                                    ii.header == 'Resource Access Details'
                                ) {
                                    ii.contents.forEach((i) => {
                                        if (i['key'] == 'Resource paths include' || i['key'] == 'Resource path') {
                                            i['values'].forEach((iii) => {
                                                Resource_paths.push(iii);
                                            });
                                        } else if (
                                            i['key'].includes('Source IPs') ||
                                            i['key'].includes('Actors include')
                                        ) {
                                            alertExtraInfo[i.key] = JSON.stringify(i.values);
                                        }
                                    });
                                } else {
                                    ii.contents.forEach((i) => {
                                        if (i['type'] == 'device') {
                                            alertExtraInfo[i.key] = JSON.stringify(
                                                i.values.map(({ hostname, ip }) => ({
                                                    hostname,
                                                    ip
                                                }))
                                            );
                                        } else if (i['type'] != 'timestamp') {
                                            alertExtraInfo[i.key] = JSON.stringify(i.values);
                                        }
                                    });
                                }
                            });
                        });
                        Resource_paths = [...new Set(Resource_paths)].join('\n');
                        alertExtraInfo['Resource_paths'] = Resource_paths ? Resource_paths : undefined;
                        alertExtraInfo['Endpoint Details'] = values ? values : undefined;
                    }
                    acc.push({ alertExtraInfo });
                }
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        for (const info of alertInfo) {
            const lastindex = summary.lastIndexOf(']');
            let ss = summary.substr(lastindex + 1).split('::');
            let desc = `Observed ${ss[ss.length - 1]}\n\n`;
            for (const key in info.alertExtraInfo) {
                if (Object.hasOwnProperty.call(info.alertExtraInfo, key)) {
                    const value = info.alertExtraInfo[key];
                    if (value !== undefined) {
                        desc += `${key}: ${value}\n`;
                    }
                }
            }
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    function breachUrl() {
        showFlag('info', 'breach Url:', `${breach_Url.replace('hXXps[:]', 'https:')}`, 'manual');
    }
    addButton('generateDescription', 'Description', generateDescription);
    addButton('breachUrl', 'breachUrl', breachUrl);
}

function SangforAlertHandler(...kwargs) {
    var { summary, rawLog, LogSourceDomain, DecoderName } = kwargs[0];
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                const regex = /(\b\w+=)([^=\s].*?)(?=\s+\w+=|$)/g;
                let match;
                const matches = {};
                while ((match = regex.exec(log)) !== null) {
                    let item = match[0].split('=');
                    matches[item[0]] = item.slice(1, item.length).join('=');
                }
                console.log(matches);
                var pattern = /event_evidence.*?(?=suffer_classify1_id_name)/g;
                let logArray = log.split(' ').filter((item) => item !== ''); //Remove extra whitespace from the string
                if (DecoderName == 'cyberark_cef') {
                    let data_json = {
                        'Event time': logArray.slice(0, 3).join(' '),
                        'event_desc': matches.event_desc ? matches.event_desc : undefined,
                        'dhost': matches.dhost ? matches.dhost : undefined,
                        'dst': matches.dst ? matches.dst : undefined,
                        'duser': matches.duser ? matches.duser : undefined,
                        'shost': matches.shost ? matches.shost : undefined,
                        'src': matches.src ? matches.src : undefined,
                        'suser': matches.suser ? matches.suser : undefined
                    };
                    data_json[matches.cs3Label] = matches.cs3 ? matches.cs3 : undefined;
                    acc.push(data_json);
                } else if (DecoderName == 'trellix_cef') {
                    let data_json = {
                        rt: matches.rt ? matches.rt : undefined,
                        dvchost: matches.dvchost ? matches.dvchost : undefined,
                        dvc: matches.dvc ? matches.dvc : undefined,
                        suser: matches.suser ? matches.suser.replace(/[<>]/g, '') : undefined,
                        src: matches.src ? matches.src : undefined,
                        duser: matches.duser ? matches.duser : undefined,
                        dst: matches.dst ? matches.dst : undefined,
                        sourceDnsDomain: matches.sourceDnsDomain ? matches.sourceDnsDomain : undefined,
                        msg: matches.msg ? matches.msg : undefined,
                        act: matches.act ? matches.act : undefined,
                        subject: matches.subject ? matches.subject : undefined,
                        fname: matches.fname ? matches.fname : undefined,
                        fileType: matches.fileType ? matches.fileType : undefined,
                        filePath: matches.filePath ? matches.filePath : undefined,
                        request: matches.request ? matches.request : undefined
                    };
                    data_json[matches.cs1Label] = matches.cs1 ? matches.cs1 : undefined;
                    data_json[matches.cs4Label] = matches.cs4 ? matches.cs4 : undefined;
                    data_json[matches.cs6Label] = matches.cs6 ? matches.cs6 : undefined;
                    data_json['Malicious_Domain'] = matches.cs5 ? matches.cs5 : undefined;
                    data_json[matches.flexString2Label] = matches.flexString2 ? matches.flexString2 : undefined;
                    acc.push(data_json);
                } else if (DecoderName == 'impervainc_cef') {
                    console.log('===', matches);
                    console.log('===start ', formatCurrentDateTime(parseInt(matches.start), 'impervainc_cef'));
                    let data_json = {
                        start_time: matches.start
                            ? formatCurrentDateTime(parseInt(matches.start), 'impervainc_cef')
                            : undefined,
                        end_time: matches.end
                            ? formatCurrentDateTime(parseInt(matches.end), 'impervainc_cef')
                            : undefined,
                        dhost: matches.dhost ? matches.dhost : undefined,
                        AlertTime: matches.rt ? matches.rt : undefined,
                        src: matches.src ? matches.src : undefined,
                        sptPort: matches.spt ? matches.spt : undefined,
                        dstIP: matches.dst ? matches.dst : undefined,
                        dstPort: matches.dpt ? matches.dpt : undefined,
                        protocol: matches.proto ? matches.proto : undefined,
                        request: matches.request ? matches.request : undefined,
                        requestClientApplication: matches.requestClientApplication
                            ? matches.requestClientApplication
                            : undefined,
                        msg: matches.msg ? matches.msg : undefined
                    };
                    data_json[matches.cs1Label] = matches.cs1 ? matches.cs1 : undefined;
                    data_json[matches.cs2Label] = matches.cs2 ? matches.cs2 : undefined;
                    data_json[matches.cs3Label] = matches.cs3 ? matches.cs3 : undefined;
                    data_json[matches.cs4Label] = matches.cs4 ? matches.cs4 : undefined;
                    data_json[matches.cs5Label] = matches.cs5 ? matches.cs5 : undefined;
                    data_json[matches.cs6Label] = matches.cs6 ? matches.cs6 : undefined;
                    data_json[matches.cs7Label] = matches.cs7 ? matches.cs7 : undefined;
                    data_json[matches.cs8Label] = matches.cs8 ? matches.cs8 : undefined;
                    data_json[matches.cs9Label] = matches.cs9 ? matches.cs9 : undefined;

                    acc.push(data_json);
                } else if (DecoderName == 'sangfor') {
                    let data_json = {
                        'Event time': logArray.slice(0, 3).join(' '),
                        'act': matches.act ? matches.act : undefined,
                        'dst': matches.dst ? matches.dst : undefined,
                        'src': matches.src ? matches.src : undefined,
                        'Request': matches.Request ? matches.Request.replace(/\[\.\]/g, '.') : undefined
                    };
                    let vt_domain = 'https://www.virustotal.com/gui/domain/' + matches.Request.replace(/\[\.\]/g, '.');
                    data_json['vt'] = `<a href="${vt_domain}">${vt_domain}</a>`;
                    acc.push(data_json);
                } else if (DecoderName == 'checkpoint_cef') {
                    let createtime = formatCurrentDateTime(Number(matches.creation_time) * 1000, 'checkpoint_cef');
                    console.log('===', createtime);
                    let data_json = {
                        createtime: createtime,
                        Signature: matches.Signature ? matches.Signature : undefined,
                        cp_severity: matches.cp_severity ? matches.cp_severity : undefined,
                        src: matches.src ? matches.src : undefined,
                        dst: matches.dst ? matches.dst : undefined,
                        act: matches.act ? matches.act : undefined,
                        origin: matches.origin ? matches.origin : undefined,
                        product: matches.product ? matches.product : undefined,
                        inzone: matches.inzone ? matches.inzone : undefined,
                        outzone: matches.outzone ? matches.outzone : undefined
                    };
                    data_json[matches.cs2Label] = matches.cs2 ? matches.cs2 : undefined;
                    data_json[matches.cs3Label] = matches.cs3 ? matches.cs3 : undefined;
                    data_json[matches.cs4Label] = matches.cs4 ? matches.cs4 : undefined;
                    data_json[matches.flexNumber1Label] = matches.flexNumber1 ? matches.flexNumber1 : undefined;
                    data_json[matches.flexNumber2Label] = matches.flexNumber2 ? matches.flexNumber2 : undefined;
                    data_json[matches.flexString2Label] = matches.flexString2 ? matches.flexString2 : undefined;
                    acc.push(data_json);
                } else if (DecoderName == 'incapsula_cef') {
                    let data_json = {
                        requestClientApplication: matches.requestClientApplication
                            ? matches.requestClientApplication
                            : undefined,
                        request: matches.request ? matches.request : undefined,
                        requestMethod: matches.requestMethod ? matches.requestMethod : undefined,
                        postbody: matches.postbody ? matches.postbody : undefined,
                        qstr: matches.qstr ? matches.qstr : undefined,
                        act: matches.act ? matches.act : undefined,
                        sip: matches.sip ? matches.sip : undefined,
                        spt: matches.spt ? matches.spt : undefined,
                        xff: matches.xff ? matches.xff : undefined,
                        cpt: matches.cpt ? matches.cpt : undefined,
                        src: matches.src ? matches.src : undefined
                    };
                    data_json[matches.cs9Label] = matches.cs9 ? matches.cs9 : undefined;
                    acc.push(data_json);
                } else if (DecoderName == 'nnt_cef') {
                    let data_json = {
                        'Event time': logArray.slice(0, 3).join(' '),
                        'dvchost': matches.dvchost ? matches.dvchost : undefined,
                        'reason': matches.reason ? matches.reason : undefined,
                        'src': matches.src ? matches.src : undefined,
                        'suser': matches.suser ? matches.suser : undefined,
                        'filePath': matches.filePath ? matches.filePath : undefined,
                        'fileHash': matches.fileHash ? matches.fileHash : undefined,
                        'filePermission': matches.filePermission ? matches.filePermission : undefined,
                        'fileModificationTime': matches.fileModificationTime.split('.')[0] + 'Z',
                        'outcome': matches.outcome ? matches.outcome : undefined
                    };
                    acc.push(data_json);
                } else if (DecoderName == 'forcepoint_cef') {
                    let data_json = {
                        'Event time': logArray.slice(0, 3).join(' '),
                        'dvchost': matches.dvc ? matches.dvc : undefined,
                        'src': matches.src ? matches.src : undefined,
                        'spt': matches.spt ? matches.spt : undefined,
                        'dst': matches.dst ? matches.dst : undefined,
                        'dpt': matches.dpt ? matches.dpt : undefined,
                        'act': matches.act ? matches.act : undefined,
                        'request': matches.request ? matches.request : undefined,
                        'requestClientApplication': matches.requestClientApplication
                            ? matches.requestClientApplication
                            : undefined,
                        'requestMethod': matches.requestMethod ? matches.requestMethod : undefined,
                        'suer': matches.suer ? matches.suer : undefined
                    };
                    data_json[matches.cs1Label] = matches.cs1 ? matches.cs1 : undefined;
                    data_json[matches.cs3Label] = matches.cs3 ? matches.cs3 : undefined;
                    acc.push(data_json);
                } else if (DecoderName == 'trendmicro_cef') {
                    let data_json = {
                        'Event time': logArray.slice(0, 3).join(' '),
                        'dvchost': matches.dvc ? matches.dvc : undefined,
                        'fname': matches.fname ? matches.fname : undefined,
                        'msg': matches.msg ? matches.msg : undefined,
                        'shost': matches.shost ? matches.shost : undefined,
                        'src': matches.src ? matches.src : undefined
                    };
                    data_json[matches.cs1Label] = matches.cs1 ? matches.cs1 : undefined;
                    data_json[matches.cn1Label] = matches.cn1 ? matches.cn1 : undefined;
                    acc.push(data_json);
                } else if (DecoderName == 'arista_cef') {
                    let data_json = {
                        'Event time': logArray.slice(0, 3).join(' '),
                        'shost': matches.shost ? matches.shost : undefined,
                        'src': matches.src ? matches.src : undefined,
                        'dhost': matches.dhost ? matches.dhost : undefined,
                        'dst': matches.dst ? matches.dst : undefined
                    };
                    data_json[matches.cs2Label] = matches.cs2 ? matches.cs2 : undefined;
                    data_json[matches.cs4Label] = matches.cs4 ? matches.cs4 : undefined;
                    data_json[matches.cs5Label] = matches.cs5 ? matches.cs5 : undefined;
                    acc.push(data_json);
                } else if (DecoderName == 'networkbox') {
                    let data_json = {
                        'Event time': logArray.slice(0, 3).join(' '),
                        'summary': matches.summary ? matches.summary : undefined,
                        'local_n': matches.local_n ? matches.local_n : undefined,
                        'network_input': matches.network_input ? matches.network_input : undefined,
                        'remote_n': matches.remote_n ? matches.remote_n : undefined,
                        'urlhost': matches.urlhost ? matches.urlhost : undefined,
                        'result': matches.result ? matches.result : undefined
                    };
                    acc.push(data_json);
                } else if (DecoderName == 'f5-asm-cef') {
                    let data_json = {
                        'Event time': logArray.slice(0, 3).join(' '),
                        'src': matches.src ? matches.src : undefined,
                        'dst': matches.dst ? matches.dst : undefined,
                        'dpt': matches.dpt ? matches.dpt : undefined,
                        'dvchost': matches.dvchost ? matches.dvchost : undefined,
                        'dvc': matches.dvc ? matches.dvc : undefined,
                        'request': matches.request ? matches.request : undefined,
                        'requestMethod': matches.requestMethod ? matches.requestMethod : undefined,
                        'action': matches.act ? matches.act : undefined
                    };
                    data_json[matches.cn1Label] = matches.cn1 ? matches.cn1 : undefined;
                    data_json[matches.cs3Label] = matches.cs3 ? matches.cs3 : undefined;
                    data_json[matches.cs5Label] = matches.cs5 ? matches.cs5 : undefined;
                    data_json[matches.cs6Label] = matches.cs6 ? matches.cs6 : undefined;
                    acc.push(data_json);
                } else if (window.location.href.includes('macaumss')) {
                    acc.push({
                        'Event time': logArray.slice(0, 3).join(' '),
                        'event_desc': matches.event_desc ? matches.event_desc : undefined,
                        'dev_name': matches.dev_name ? matches.dev_name : undefined,
                        'attack_ip': matches.attack_ip ? matches.attack_ip : undefined,
                        'suffer_ip': matches.suffer_ip ? matches.suffer_ip : undefined,
                        'suffer_port': matches.suffer_port ? matches.suffer_port : undefined,
                        'status_code': matches.status_code ? matches.status_code : undefined,
                        'x_forwarded_for': matches.x_forwarded_for ? matches.x_forwarded_for : undefined,
                        'event_evidence': log.match(pattern) ? log.match(pattern)[0] : undefined,
                        'attack_type_name': matches.attack_type_name ? matches.attack_type_name : undefined
                    });
                } else {
                    acc.push({
                        'Event time': logArray.slice(0, 3).join(' '),
                        'event_desc': matches.event_desc ? matches.event_desc : undefined,
                        'dev_name': matches.dev_name ? matches.dev_name : undefined,
                        'suffer_ip': matches.suffer_ip ? matches.suffer_ip : undefined,
                        'attack_ip': matches.attack_ip ? matches.attack_ip : undefined,
                        'event_evidence': matches.event_evidence ? matches.event_evidence : undefined,
                        'url': matches.url ? matches.url : undefined,
                        'suggest': matches.suggest ? matches.suggest : undefined,
                        'src': matches.src ? matches.src : undefined,
                        'dst': matches.dst ? matches.dst : undefined,
                        'msg': matches.msg ? matches.msg : undefined,
                        'Recommand': matches.cs3 ? matches.cs3 : undefined
                    });
                }
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    function generateDescription() {
        const cachedMappingContent = GM_getValue('cachedMappingContent', null);
        const alertDescriptions = [];
        for (const info of alertInfo) {
            const lastindex = summary.lastIndexOf(']');
            let desc = '';
            if (summary.includes('- ')) {
                desc += `Observed ${summary.substring(summary.indexOf('-', lastindex) + 1).trim()}\n`;
            } else {
                desc += `Observed ${summary.substr(lastindex + 1)}\n`;
            }
            console.log('===', desc);
            for (const key in info) {
                if (Object.hasOwnProperty.call(info, key)) {
                    const value = info[key];
                    if (value !== undefined && value !== '0.0.0.0') {
                        if (key == 'event_evidence') {
                            desc += `${key}: ${value.replace(/</g, '&lt;').replace(/>/g, '&gt;')}\n`;
                        } else if (key == 'start_time' || key == 'end_time' || key == 'AlertTime') {
                            desc += `${key}(<span class="red_highlight">GMT+8</span>): ${value.split('.')[0]}\n`;
                        } else {
                            desc += `${key}: ${value}\n`;
                        }
                    }
                }
            }

            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function MultipleAccountAlertHandler(...kwargs) {
    var { summary, rawLog } = kwargs[0];
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const json_alert = JSON.parse(log)['win'];
                const { targetUserName, targetDomainName, subjectUserName, subjectDomainName, subjectLogonId } =
                    json_alert['eventdata'];
                const { systemTime, computer, message } = json_alert['system'];
                alertExtraInfo = {
                    Eventtime: systemTime ? systemTime : undefined,
                    computer: computer ? computer : undefined,
                    targetUserName: targetUserName ? targetUserName : undefined,
                    targetDomainName: targetDomainName ? targetDomainName : undefined,
                    subjectUserName: subjectUserName ? subjectUserName : undefined,
                    subjectDomainName: subjectDomainName ? subjectDomainName : undefined,
                    message: message ? message.split('\r\n\r\n')[0] : undefined
                };
                acc.push({ alertExtraInfo });
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    function generateDescription() {
        const alertDescriptions = [];
        const single = [];
        const lastindex = summary.lastIndexOf(']');
        let desc = `Observed ${summary.substr(lastindex + 1)}\n`;
        for (const info of alertInfo) {
            let desc_ = '',
                single_ = '';
            for (const key in info.alertExtraInfo) {
                if (Object.hasOwnProperty.call(info.alertExtraInfo, key)) {
                    const value = info.alertExtraInfo[key];
                    if (value !== undefined) {
                        if (key == 'Eventtime') {
                            desc_ += `${key}(<span class="red_highlight">GMT</span>): ${value.split('.')[0] + 'Z'}\n`;
                        } else if (
                            key == 'subjectUserName' ||
                            key == 'subjectDomainName' ||
                            key == 'computer' ||
                            key == 'message' ||
                            key == 'targetDomainName'
                        ) {
                            single_ += `${key}: ${value}\n`;
                        } else {
                            desc_ += `${key}: ${value}\n`;
                        }
                    }
                }
            }
            alertDescriptions.push(desc_);
            single.push(single_);
        }
        desc += [...new Set(single)].join('\n');
        desc += '\n';
        desc += [...new Set(alertDescriptions)].join('\n');
        showDialog(desc);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

/**
 * Create Description and Open MDE and MDE365 button
 * @param  {...any} kwargs - Include LogSourceDomain, Labels, LogSource, TicketAutoEscalate, Status, RawLog, Summary fields
 */
function MDE365AlertHandler(...kwargs) {
    console.log('#### Code MDE365lertHandler run ####');
    const { rawLog, LogSourceDomain, summary } = kwargs[0];
    var raw_alert = 0;
    const num_alert = $('#customfield_10300-val').text().trim();
    let alertInfo_MDE = [],
        alertInfo_365 = [];
    function GMT8(params) {
        let date = new Date(params);
        date.setHours(date.getHours() + 16); // 获取当前的小时数并加上8小时
        const year = date.getUTCFullYear();
        const month = String(date.getUTCMonth() + 1).padStart(2, '0');
        const day = String(date.getUTCDate()).padStart(2, '0');
        const hours = String(date.getUTCHours()).padStart(2, '0');
        const minutes = String(date.getUTCMinutes()).padStart(2, '0');
        const seconds = String(date.getUTCSeconds()).padStart(2, '0');

        const formattedDate = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
        return formattedDate;
    }
    function deduplicateObjects(array) {
        return array.filter((item, index) => {
            const itemStr = JSON.stringify(item);
            return index === array.findIndex((obj) => JSON.stringify(obj) === itemStr);
        });
    }
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            let logObj = '';
            if (log != '') {
                try {
                    if (log.charAt(log.length - 1) == '}') {
                        const formatJson = log.substring(log.indexOf('{')).trim();
                        logObj = JSON.parse(formatJson.replace(/\\\(n/g, '\\n('));
                    } else {
                        const formatJson = log.substring(log.indexOf('{')).trim() + '"}]}}';
                        logObj = JSON.parse(formatJson.replace(/\\\(n/g, '\\n('));
                    }
                    if (logObj['integration'] == 'Wazuh-MDE') {
                        raw_alert += 1;
                        let { title, computerDnsName, relatedUser, evidence, alertCreationTime, loggedOnUsers, id } =
                            logObj['mde'];
                        let dotIndex = alertCreationTime.lastIndexOf('.');

                        let dateTimeStr = GMT8(alertCreationTime.slice(0, dotIndex));
                        const alert = { title, Host: computerDnsName, dateTimeStr, id };

                        let alerts = [];
                        let processCommandLine = '';
                        let evidences = { user: [], registry: [], file: [], process: [], ip: [], url: [] },
                            devices = {};
                        if (evidence) {
                            if (relatedUser) {
                                devices['relatedUser'] =
                                    `${relatedUser['userName']}\\\\${relatedUser['domainName']}(DomainName)`;
                            }
                            loggedOnUsers.forEach(function (loggedOnUser) {
                                if (loggedOnUser) {
                                    if (!devices['loggedOnUsers']) {
                                        devices['loggedOnUsers'] = [];
                                    }
                                    devices['loggedOnUsers'].push({
                                        loggedOnUser: `${loggedOnUser['accountName']}\\\\${loggedOnUser['domainName']}(DomainName)`
                                    });
                                }
                                console.log('===', devices);
                            });
                            for (const evidenceItem of evidence) {
                                if (evidenceItem.entityType == 'Registry' && evidenceItem.registryKey != undefined) {
                                    if (evidenceItem.registryHive != undefined) {
                                        evidences['registry'].push({
                                            registryKey: `${evidenceItem.registryHive}\\\\${evidenceItem.registryKey}`,
                                            registryValue: evidenceItem.registryValue
                                        });
                                    } else {
                                        evidences['registry'].push({
                                            registryKey: `${evidenceItem.registryKey}`,
                                            registryValue: evidenceItem.registryValue
                                        });
                                    }
                                }
                                if (evidenceItem.entityType === 'User') {
                                    let userEntry = {};
                                    if ('userPrincipalName' in evidenceItem) {
                                        userEntry['userPrincipalName'] =
                                            `${evidenceItem.userPrincipalName}\\\\${evidenceItem.domainName}(DomainName)`;
                                    } else {
                                        userEntry['accountName'] =
                                            `${evidenceItem.accountName}\\\\${evidenceItem.domainName}(DomainName)`;
                                    }
                                    userEntry['userSid'] = evidenceItem.userSid;
                                    userEntry['aadUserId'] = evidenceItem.aadUserId;
                                    evidences['user'].push(userEntry);
                                }
                                if (evidenceItem.entityType === 'File') {
                                    console.log('===', WhiteFilehash(evidenceItem.sha1));
                                    if (WhiteFilehash(evidenceItem.sha1) || WhiteFilehash(evidenceItem.sha256)) {
                                        evidences['file'].push({
                                            File: `${evidenceItem.filePath}\\\\${evidenceItem.fileName}`
                                        });
                                    } else {
                                        evidences['file'].push({
                                            File: `${evidenceItem.filePath}\\\\${evidenceItem.fileName}`,
                                            sha256: evidenceItem.sha256
                                        });
                                    }
                                }
                                if (evidenceItem.entityType === 'Process') {
                                    if (evidenceItem.processCommandLine !== undefined) {
                                        processCommandLine = evidenceItem.processCommandLine.replace(
                                            /\r\n\r\n+/g,
                                            '\n'
                                        );
                                        console.log(processCommandLine);
                                    }
                                    let processEntry = {};
                                    processEntry['File'] = `${evidenceItem.filePath}\\\\${evidenceItem.fileName}`;
                                    if (
                                        evidenceItem.processCommandLine !== undefined &&
                                        evidenceItem.processCommandLine.includes('EncodedCommand')
                                    ) {
                                        let cmd_length = evidenceItem.processCommandLine.split(' ').length;
                                        processEntry['Decode_Cmd'] = atob(
                                            evidenceItem.processCommandLine
                                                .split(' ')
                                                [cmd_length - 1].replace(/['"]/g, '')
                                        );
                                    }
                                    processEntry['cmd'] = processCommandLine;
                                    processEntry['accountName'] = evidenceItem.accountName;

                                    if (!WhiteFilehash(evidenceItem.sha1) && !WhiteFilehash(evidenceItem.sha256)) {
                                        processEntry['sha256'] = evidenceItem.sha256;
                                    }

                                    evidences['process'].push(processEntry);
                                }
                                if (evidenceItem.entityType === 'Url') {
                                    evidences['url'].push({ url: evidenceItem.url });
                                }
                                if (evidenceItem.entityType === 'Ip') {
                                    evidences['ip'].push({ ip: evidenceItem.ipAddress });
                                }
                            }
                        }
                        let alert_single = {};
                        if (evidences.process) {
                            evidences.process = deduplicateObjects(evidences.process);
                        }
                        if (evidences.user) {
                            evidences.user = deduplicateObjects(evidences.user);
                        }

                        const valuesToRemove = new Set(evidences.process.map((x) => x['sha256']));
                        evidences.file = evidences.file.filter((obj) => !valuesToRemove.has(obj['sha256']));
                        Object.assign(alert_single, devices, evidences);
                        alert_single['description'] = alert['description'] || undefined;
                        alerts.push(alert_single);
                        let creationTime = GMT8(logObj['mde']['alertCreationTime'].split('.')[0]);
                        let lastEventTime = GMT8(logObj['mde']['lastEventTime'].split('.')[0]);

                        alertInfo_MDE.push({
                            creationTime: creationTime,
                            lastEventTime: lastEventTime,
                            Host: logObj['mde'].computerDnsName,
                            summary: logObj['mde'].title,
                            alerts: alerts,
                            id: logObj['mde'].id,
                            description: logObj['mde'].description
                        });
                    } else {
                        raw_alert += 1;
                        let alerts = [];
                        logObj['incidents']['alerts'].forEach(function (alert, index) {
                            let entities = {
                                    user: [],
                                    registry: [],
                                    file: [],
                                    process: [],
                                    ip: [],
                                    url: [],
                                    MailMessage: [],
                                    CloudApplication: []
                                },
                                devices = {};
                            if (alert !== undefined) {
                                alert['devices'].forEach(function (device) {
                                    devices['Host'] = device['deviceDnsName'];
                                    let loggedOnUsers = device['loggedOnUsers'][0];
                                    if (loggedOnUsers) {
                                        devices['loggedOnUsers'] =
                                            `${loggedOnUsers['accountName']}\\\\${loggedOnUsers['domainName']}(DomainName)`;
                                    }
                                });
                                alert['entities'].forEach(function (entity) {
                                    if (entity['entityType'] == 'User' || entity['entityType'] == 'Mailbox') {
                                        let userEntry = {};
                                        if ('userPrincipalName' in entity) {
                                            userEntry['userPrincipalName'] =
                                                `${entity['userPrincipalName']}\\\\${entity['domainName']}(DomainName)`;
                                        } else {
                                            userEntry['accountName'] =
                                                `${entity['accountName']}\\\\${entity['domainName']}(DomainName)`;
                                        }
                                        userEntry['userSid'] = entity['userSid'];
                                        userEntry['aadUserId'] = entity['aadUserId'];
                                        entities['user'].push(userEntry);
                                    }
                                    if (entity['entityType'] == 'CloudApplication') {
                                        entities['CloudApplication'].push({
                                            applicationId: entity['applicationId'],
                                            applicationName: entity['applicationName']
                                        });
                                    }
                                    if (entity['entityType'] == 'Process') {
                                        // if (entity.processCommandLine == undefined) {
                                        //     return;
                                        // }
                                        let fileEntry = {
                                            File: `${entity['filePath']}\\\\${entity['fileName']}`,
                                            detectionStatus: entity['detectionStatus']
                                        };
                                        if (entity.processCommandLine && entity.processCommandLine !== undefined) {
                                            processCommandLine = entity.processCommandLine.replace(/\r\n\r\n+/g, '\n');
                                            fileEntry['cmd'] = processCommandLine;
                                            if (processCommandLine.includes('EncodedCommand')) {
                                                let cmd_length = processCommandLine.split(' ').length;
                                                fileEntry['Decode_Cmd'] = atob(
                                                    processCommandLine.split(' ')[cmd_length - 1].replace(/['"]/g, '')
                                                );
                                            }
                                        }
                                        fileEntry['accountName'] = entity.accountName;
                                        if (
                                            Object.keys(entity).includes('sha256') &&
                                            (WhiteFilehash(entity['sha256']) || WhiteFilehash(entity['sha1']))
                                        ) {
                                            entities['process'].push(fileEntry);
                                        } else {
                                            fileEntry['sha256'] = entity['sha256'];
                                            entities['process'].push(fileEntry);
                                        }
                                    }

                                    if (entity['entityType'] == 'File') {
                                        const fileEntry = {
                                            File: `${entity['filePath']}\\\\${entity['fileName']}`,
                                            detectionStatus: entity['detectionStatus'],
                                            deviceId: entity['deviceId']
                                        };
                                        if (
                                            Object.keys(entity).includes('sha256') &&
                                            (WhiteFilehash(entity['sha256']) || WhiteFilehash(entity['sha1']))
                                        ) {
                                            entities['file'].push(fileEntry);
                                        } else {
                                            fileEntry['sha256'] = entity['sha256'];
                                            entities['file'].push(fileEntry);
                                        }
                                    }

                                    if (entity['entityType'] == 'Ip') {
                                        entities['ip'].push({ ip: entity['ipAddress'] });
                                    }
                                    if (entity['entityType'] == 'Url') {
                                        entities['url'].push({ url: entity['url'] });
                                    }
                                    if (entity['entityType'] == 'MailMessage') {
                                        entities['MailMessage'].push({
                                            evidenceCreationTime: entity['evidenceCreationTime'].split('.')[0] + 'Z',
                                            sender: entity['sender'],
                                            recipient: entity['recipient'],
                                            subject: entity['subject'],
                                            remediationStatus: entity['remediationStatus']
                                        });
                                    }
                                    if (entity['entityType'] == 'Registry' && entity['registryKey'] != undefined) {
                                        entities['registry'].push({
                                            registryKey: `${entity['registryHive']}\\\\${entity['registryKey']}`,
                                            registryValue: entity['registryValue']
                                        });
                                    }
                                });
                                let alert_single = {};
                                if (logObj['incidents'].incidentName != alert['title']) {
                                    alert_single['Title'] = alert['title'];
                                }
                                alert_single['alertId'] = alert['alertId'];
                                if (entities.process) {
                                    entities.process = deduplicateObjects(entities.process);
                                }
                                if (entities.user) {
                                    entities.user = deduplicateObjects(entities.user);
                                }
                                const valuesToRemove = new Set(entities.process.map((x) => x['sha256']));
                                entities.file = entities.file.filter((obj) => !valuesToRemove.has(obj['sha256']));
                                Object.assign(alert_single, devices, entities);
                                alert_single['description'] = alert['description'] || undefined;
                                alerts.push(alert_single);
                            }
                        });
                        let creationTime = GMT8(logObj['incidents']['createdTime'].split('.')[0]);
                        alertInfo_365.push({
                            creationTime: creationTime,
                            summary: logObj['incidents'].incidentName,
                            alerts: alerts,
                            incidenturi: logObj['incidents'].incidentUri
                        });
                    }
                } catch (error) {
                    console.error(`Error: ${error.message}`);
                }
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertDescriptions = [];
    let entities = [];
    parseLog(rawLog);
    const cachedMappingContent = GM_getValue('cachedMappingContent', null);
    const invalidValues = ['', 'N/A', undefined, null, `undefined\\\\undefined`];
    const excludedKeys = new Set(['summary', 'alertid', 'incidenturi', 'extrainfo', 'id']);
    function genDescription(alertInfo) {
        console.log('===alertInfo', alertInfo);
        for (const info of alertInfo) {
            let desc = '';
            if (LogSourceDomain == cachedMappingContent['kka']) {
                desc = `观察到 ${info.summary}\n`;
            } else {
                desc = `Observed ${info.summary}\n`;
            }
            try {
                for (let key in info) {
                    if (Array.isArray(info[key])) {
                        info[key].forEach((item) => {
                            for (let subKey in item) {
                                console.log('===subKey', item[subKey], subKey);
                                if (Array.isArray(item[subKey])) {
                                    item[subKey].forEach((i) => {
                                        const hasValidValue = Object.keys(i).some(
                                            (sub_key) => !invalidValues.includes(i[sub_key])
                                        );
                                        if (hasValidValue) {
                                            desc += '\n';
                                        }
                                        for (let sub_key in i) {
                                            if (!invalidValues.includes(i[sub_key])) {
                                                desc += `${sub_key}: ${i[sub_key]}\n`;
                                                if (['accountName', 'userSid', 'userPrincipalName'].includes(sub_key)) {
                                                    entities.push(`${sub_key}: ${i[sub_key]}`);
                                                }
                                            }
                                        }
                                    });
                                } else if (!invalidValues.includes(item[subKey]) && subKey !== 'alertId') {
                                    desc += `${subKey}: ${item[subKey]}\n`;
                                    if (subKey == 'Host') {
                                        entities.push(`${subKey}: ${item[subKey]}`);
                                    }
                                }
                            }
                            if (info[key].length != 1) {
                                desc += '\n';
                            }
                        });
                    } else {
                        if (!invalidValues.includes(info[key]) && !excludedKeys.has(key)) {
                            console.log('===MDE', key, info[key]);
                            if (key == 'creationTime' || key == 'lastEventTime') {
                                desc += `${key}(<span class="red_highlight">GMT+8</span>): ${info[key]}\n`;
                            } else {
                                desc += `${key}: ${info[key]}\n`;
                                if (key == 'Host') {
                                    entities.push(`${key}: ${info[key]}`);
                                }
                            }
                        }
                    }
                }
            } catch (error) {
                console.error(`Error: ${error}`);
            }
            let MDEURL = '';
            if (LogSourceDomain == cachedMappingContent['wwa']) {
                if (info.id && !MDEURL.includes(info.id)) {
                    MDEURL += `https://security.microsoft.com/alerts/${info.id}<br>`;
                }
                if (info.incidenturi) {
                    let incident_url = info.incidenturi.replace('hXXps[:]', 'https:') + '<br>';
                    MDEURL += incident_url;
                }
                desc += `MDE URL: \n${MDEURL}\n`;
            }
            alertDescriptions.push(desc);
        }
    }

    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }

    function generateDescription() {
        genDescription(alertInfo_MDE);
        genDescription(alertInfo_365);
        let alertMsg = [...new Set(alertDescriptions)].join('\n');
        if (
            LogSourceDomain == cachedMappingContent['ffa'] ||
            LogSourceDomain == cachedMappingContent['cta'] ||
            LogSourceDomain == cachedMappingContent['tta']
        ) {
            let extra = '|Item|Finding|';
            if (LogSourceDomain == cachedMappingContent['ffa']) {
                extra = 'Remediation Advise:建议\n|Item|Finding|\n|Type| |\n|Severity| |';
            }
            alertMsg = `${extra}
|Remediation Advise| |
|Suspicious Findings| |
|Affected entities|${[...new Set(entities)].join('\n')}|
|Supporting information|${alertMsg
                .split('\n')
                .filter((line) => line.trim() !== '')
                .join('\n')
                .replace(/\|/g, '\\|')}|
|Correlation Ticket|${window.location.href.match(/MSS-\d+/)[0]}|
|Other| | `;
        }
        showDialog(alertMsg);
    }
    function openMDE() {
        let MDEURL = [];
        for (const info of alertInfo_MDE) {
            const { id } = info;
            if (id) {
                MDEURL.push(`https://security.microsoft.com/alerts/${id}`);
            }
        }
        for (const info of alertInfo_365) {
            info.alerts.forEach((alert) => {
                if (alert.alertId) {
                    MDEURL.push(`https://security.microsoft.com/alerts/${alert.alertId}`);
                }
            });
            if (info.incidenturi) {
                let incident_url = info.incidenturi.replace('hXXps[:]', 'https:');
                // MDEURL += incident_url;
                MDEURL.push(incident_url);
            }
        }
        MDEURL = [...new Set(MDEURL)];
        let MDEURL_text = MDEURL.join('<br>');
        showFlag('info', 'MDE URL:', `${MDEURL_text}`, 'manual');
        let url = 'https://security.microsoft.com/homepage?&current=';
        url += LogSourceDomain;
        for (let i = 0; i < MDEURL.length; i++) {
            let mde_url = `&url${i}=${MDEURL[i]}`;
            url += mde_url;
            console.log(MDEURL[i]);
        }
        let MDE_Assist_ = localStorage.getItem('MDE_Assist');
        if (MDE_Assist_ != 0) {
            GM_openInTab(url, {
                active: false, // 设置为 false，以在后台打开，不激活新标签页
                insert: true // 设置为 true，将新标签页插入到当前标签页之后
            });
        }
    }
    addButton('generateDescription', 'Description', generateDescription);
    addButton('openMDE', 'MDE', openMDE);
}

function FireeyeAlertHandler(...kwargs) {
    var { summary, rawLog } = kwargs[0];
    var raw_alert = 0;
    const num_alert = $('#customfield_10300-val').text().trim();
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                const regex = /(\b\w+=)([^=\s].*?)(?=\s+\w+=|$)/g;
                let match;
                const matches = {};
                while ((match = regex.exec(log)) !== null) {
                    let item = match[0].split('=');
                    matches[item[0]] = item.slice(1, item.length).join('=');
                }
                raw_alert += 1;
                let logArray = log.split(' ').filter((item) => item !== ''); //Remove extra whitespace from the string
                acc.push({
                    'Event time': logArray.slice(0, 3).join(' '),
                    'Vlan': matches.cn1 ? matches.cn1 : undefined,
                    'Sid': matches.cn2 ? matches.cn2 : undefined,
                    'CncHost': matches.cs5 ? matches.cs5 : undefined,
                    'CncPort': matches.cn3 ? matches.cn3 : undefined,
                    'Sname': matches.cs1 ? matches.cs1 : undefined,
                    'anomaly': matches.cs2 ? matches.cs2 : undefined,
                    'Link': matches.cs4 ? matches.cs4 : undefined,
                    'Channel': matches.cs6 ? matches.cs6 : undefined,
                    'request': matches.request ? matches.request : undefined,
                    'requestClientApplication': matches.requestClientApplication
                        ? matches.requestClientApplication
                        : undefined,
                    'requestMethod': matches.requestMethod ? matches.requestMethod : undefined,
                    'dst': matches.dst ? matches.dst : undefined,
                    'dpt': matches.dpt ? matches.dpt : undefined,
                    'src': matches.src ? matches.src : undefined,
                    'spt': matches.spt ? matches.spt : undefined,
                    'dvchost': matches.dvchost ? matches.dvchost : undefined,
                    'dvc': matches.dvc ? matches.dvc : undefined
                });
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        for (const info of alertInfo) {
            const lastindex = summary.lastIndexOf(']');
            let desc = `Observed ${summary.substr(lastindex + 1)}\n`;
            for (const key in info) {
                if (Object.hasOwnProperty.call(info, key)) {
                    const value = info[key];
                    if (value !== undefined) {
                        desc += `${key}: ${value}\n`;
                    }
                }
            }
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function WebAccesslogAlertHandler(...kwargs) {
    var { summary, rawLog, DecoderName } = kwargs[0];
    var raw_alert = 0;
    function escapeJsString(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;');
    }
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                if (
                    !summary.toLowerCase().includes('higher than allowed on most browsers. possible attack.') &&
                    !log.includes('DEBUG:')
                ) {
                    const regex = /(\b\w+=)"([^"]*?)"/g;
                    const regex_ = /"(.*?)"/g;
                    let match;
                    const matches = {};
                    while ((match = regex.exec(log)) !== null) {
                        let item = match[0].split('=');
                        matches[item[0]] = item.slice(1, item.length).join('=');
                    }
                    let match_;
                    const matches_ = [];
                    while ((match_ = regex_.exec(log)) !== null) {
                        matches_.push(match_[0]);
                    }
                    let logArray = log.split(' ').filter((item) => item !== ''); //Remove extra whitespace from the string
                    if (logArray[8].includes(':')) {
                        if (log.includes('nginx-access')) {
                            const regex =
                                /^(?<syslog_time>\w{3}\s+\d+\s[\d:]+)\s(?<hostname>\S+)\s(?<app>\S+)\s(?<ip>\d{1,3}(?:\.\d{1,3}){3})\s-\s-\s\[(?<time>[^\]]+)\]\s"(?<method>\S+)\s(?<path>\S+)\s(?<proto>[^"]+)"\s(?<status>\d{3})\s(?<bytes>\d+)\s"(?<referer>[^"]*)"\s"(?<ua>[^"]*)"/;
                            const match = log.match(regex);
                            if (match) {
                                acc.push(match.groups);
                            }
                        } else if (log.includes('Apache-accesas')) {
                            const cleanedLog = log.replace(/A{10,}/g, 'AAAAAAAAAAAAAAAA...');
                            const regex =
                                /^(?<syslog_time>\w+\s+\d+\s+\d+:\d+:\d+)\s+(?<hostname>\S+)\s+(?<app_name>\S+)\s+(?<client_ip>\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}).*?\[(?<http_time>.*?)\]\s+"(?<method>\w+)\s+(?<url>\S+)\s+(?<protocol>HTTP\/\d\.\d)"\s+(?<status>\d+)\s+(?<size>\S+)\s+"(?<referer>.*?)"\s+"(?<user_agent>.*?)"$/;
                            const match = cleanedLog.match(regex);
                            if (match) {
                                acc.push(match.groups);
                            }
                        } else {
                            const regex =
                                /(\w{3}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2})\s+(\w+)\s+(\S+)\s+(\S+)\s+(\S+:\d+)\s+-\s+\[([^\]]+)\]\s+"(GET|POST)\s+(.+?)\s+HTTP\/1\.1"\s+(\d{3})\s+(\d+)\s+"([^"]*)"\s+"([^"]+)"/;

                            const match = log.match(regex);
                            if (match) {
                                acc.push({
                                    timestamp: match[1], // 日志时间
                                    hostname: match[2], // 主机名
                                    logType: match[3], // 日志类型（如 vami-access）
                                    sourceIp: match[4], // 来源 IP
                                    targetIpPort: match[5], // 目标 IP 和端口
                                    requestTime: match[6], // 请求时间戳
                                    method: match[7], // 请求方法
                                    url: match[8], // 请求 URL
                                    statusCode: match[9], // 状态码
                                    bytes: match[10], // 响应字节数
                                    referrer: match[11], // 引用来源
                                    userAgent: match[12] // 用户代理
                                });
                            }
                        }
                    } else {
                        if (DecoderName == 'web-accesslog-iis-default') {
                            acc.push({
                                'Event time': logArray.slice(0, 2).join(' '),
                                'Source_IP': logArray[2] ? logArray[2] : undefined,
                                'URL': logArray[4] ? logArray[4] : undefined,
                                // 'payload': logArray[5] ? escapeJsString(logArray[5]) : undefined,
                                'decode_payload': logArray[5]
                                    ? escapeJsString(decodeURIComponent(logArray[5].replace(/\+/g, ' ')))
                                    : undefined,
                                'ServerIP': logArray[8] ? logArray[8] : undefined,
                                'User-Agent': logArray[9] ? logArray[9] : undefined,
                                'upstream_status': logArray[11] ? logArray[11] : undefined
                            });
                        } else {
                            acc.push({
                                'Event time': logArray.slice(3, 5).join(' '),
                                'Source_IP': logArray[0] ? logArray[0] : undefined,
                                'URL': matches_[0] ? matches_[0] : undefined,
                                'User-Agent': matches_[2] ? matches_[2] : undefined,
                                'upstream_status': logArray[8] ? logArray[8] : undefined,
                                'upstream_addr': matches.upstream_addr ? matches.upstream_addr : undefined,
                                'sn': matches.sn ? matches.sn : undefined,
                                'http_referrer': matches.http_referrer ? matches.http_referrer : undefined,
                                'http_cookie': matches.http_cookie ? matches.http_cookie : undefined,
                                'location': matches.location ? matches.location : undefined
                            });
                        }
                    }
                } else if (log.includes('DEBUG:')) {
                    const logRegex = /(\S+)\s+(\S+)\s+-\s+-\s+\[(.*?)\]\s+"(.*?)"\s+(\d+)\s+(\d+)\s+"(.*?)"\s+"(.*?)"/;
                    const match = log.match(logRegex);
                    if (!match) {
                        console.error('日志格式不匹配');
                        return null;
                    }
                    console.log('===', match);
                    const [method, path, protocol] = match[4].split(' ');
                    acc.push({
                        'timestamp': match[3],
                        'clientIp': match[1],
                        'method': method,
                        'path': decodeURIComponent(path.replace(/\+/g, ' ')),
                        'responseSize': parseInt(match[6], 10),
                        'Source_IP': match[2],
                        'user-agent': match[8],
                        'statusCode': parseInt(match[5], 10)
                    });
                } else {
                    const regex1 =
                        /(\w{3}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2})\s+(\w+)\s+pod-console\s+(.+?)\s+HTTP\/1\.1"\s+(\d{3})\s+(\d+)\s+"([^"]*)"\s+"([^"]+)"/;
                    const regex2 =
                        /(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}\+\d{4})\s+\[([^\]]+)\]\s+"([^"]+)"\s+-\s+-\s+\[([^\]]+)\]\s+"(GET|POST)\s+(.+?)\s+HTTP\/1\.1"\s+(\d{3})\s+(\d+)\s+"([^"]*)"\s+"([^"]+)"/g;

                    // 针对 regex1 (假设只匹配一次)
                    const match1 = log.match(regex1);
                    if (match1) {
                        const [, timestamp, host, url, statusCode, bytes, referrer, userAgent] = match1;
                        acc.push({ timestamp, host, url, statusCode, bytes, referrer, userAgent });
                    }

                    // 针对 regex2 (多行匹配)
                    for (const match of log.matchAll(regex2)) {
                        const [
                            ,
                            timestamp,
                            identifier,
                            ip,
                            logTime,
                            method,
                            url,
                            statusCode,
                            bytes,
                            referrer,
                            userAgent
                        ] = match;
                        acc.push({
                            timestamp,
                            identifier,
                            ip,
                            logTime,
                            method,
                            url,
                            statusCode,
                            bytes,
                            referrer,
                            userAgent
                        });
                    }
                }
            } catch (error) {
                console.log(`Error: ${error.message}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    console.log(alertInfo);
    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            const lastindex = summary.lastIndexOf(']');
            let desc = `Observed ${summary.substr(lastindex + 1)}\n`;
            for (const key in info) {
                if (Object.hasOwnProperty.call(info, key)) {
                    const value = info[key];
                    if (value !== undefined && value !== '-' && value !== '"-"') {
                        desc += `${key}: ${value}\n`;
                    }
                }
            }
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function FireeyeEtpAlertHandler(...kwargs) {
    const { rawLog, summary } = kwargs[0];
    var raw_alert = 0;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const { meta, alert, email } = JSON.parse(log)['fireeye'];
                acc.push({
                    timestamp: alert['timestamp'],
                    accepted: email['timestamp']['accepted'],
                    last_malware: meta['last_malware'],
                    alert_type: meta['alert_type'],
                    status: email['status'],
                    source_ip: email['source_ip'],
                    rcpt_to: email['smtp']['rcpt_to'],
                    mail_from: email['smtp']['mail_from'],
                    etp_message_id: email['etp_message_id'],
                    To: email['headers']['to'],
                    From: email['headers']['from'],
                    Subject: email['headers']['subject'],
                    attachment: email['attachment']
                });
                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        for (const info of alertInfo) {
            let desc = `Observed ${summary.split(']')[1]}\n`;
            Object.entries(info).forEach(([index, value]) => {
                if (value !== undefined && value !== ' ' && index != 'Summary') {
                    if (index == 'timestamp') {
                        desc += `timestamp(<span class="red_highlight">GMT</span>): ${value.split('.')[0]}Z\n`;
                    } else if (index == 'accepted') {
                        desc += `accepted(<span class="red_highlight">GMT</span>): ${value}Z\n`;
                    } else {
                        desc += `${index}: ${value}\n`;
                    }
                }
            });
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function SentinelOneAlertHandler(...kwargs) {
    const { rawLog, summary } = kwargs[0];
    var raw_alert = 0;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                const sentinel_one = JSON.parse(log)['sentinel_one'];
                acc.push({
                    timestamp: sentinel_one.threatInfo.createdAt.split('.')[0],
                    accountName: sentinel_one.accountName,
                    agentDomain: sentinel_one.agentDomain,
                    agentIpV4: sentinel_one.agentIpV4,
                    agentOsName: sentinel_one.agentOsName,
                    agentMitigationMode: sentinel_one.agentMitigationMode,
                    filePath: sentinel_one.threatInfo.filePath,
                    sha1: sentinel_one.threatInfo.sha1,
                    confidenceLevel: sentinel_one.threatInfo.confidenceLevel,
                    threatName: sentinel_one.threatInfo.threatName,
                    processUser: sentinel_one.threatInfo.processUser,
                    agentComputerName: sentinel_one.agentComputerName,
                    agentLastLoggedInUpn: sentinel_one.agentLastLoggedInUpn,
                    maliciousProcessArguments: sentinel_one.threatInfo.maliciousProcessArguments
                });
                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];

        for (const info of alertInfo) {
            let desc = `Observed ${summary.split(']')[1]}\n`;
            Object.entries(info).forEach(([index, value]) => {
                if (value !== undefined && value !== ' ' && index != 'Summary' && value !== '') {
                    if (index == 'timestamp') {
                        desc += `timestamp(<span class="red_highlight">GMT</span>): ${value.split('.')[0]}Z\n`;
                    } else {
                        desc += `${index}: ${value}\n`;
                    }
                }
            });
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function CheckPointEmailHandler(...kwargs) {
    const { rawLog, summary, DecoderName } = kwargs[0];
    var raw_alert = 0;
    function decodeHtml(encodedString) {
        const tmpElement = document.createElement('span');
        tmpElement.innerHTML = encodedString;
        return tmpElement.innerText;
    }
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                let result = '';
                const jsonString = log.match(/{.*}/);
                if (jsonString) {
                    result = JSON.parse(jsonString);
                }
                console.log('===result', result);
                if (DecoderName == 'checkpoint-infinity-portal-saas' && !jsonString) {
                    const regex =
                        /verdict:\s*(?<verdict>[^;]+);\s*product:\s*(?<product>[^;]+);\s*action:\s*(?<action>[^;]+);\s*from_email:\s*(?<email>[^;]+);[\s\S]*?appi_name:\s*(?<appi_name>[^;]+);[\s\S]*?\]\s*(?<msg>.*)$/;
                    const match = log.match(regex);
                    if (match) {
                        console.log(match.groups);
                        acc.push(match.groups);
                    }
                    return acc;
                }

                let logArray = log.split(' ').filter((item) => item !== '');
                if (DecoderName == 'sangfor-ccom-json') {
                    let logArray = log
                        .split('|')[0]
                        .split(' ')
                        .filter((item) => item !== '');
                    console.log(logArray);
                    const eventEvidence = decodeHtml(result.event_evidence).split('End time')[0];
                    let data_json = {
                        timestamp: logArray.slice(3, 6).join(' '),
                        attackType: result.tag,
                        hostRisk: result.hostRisk,
                        srcIP: result.src_ip,
                        attack_ip: result.attack_ip,
                        attack_type_name: result.attack_type_name,
                        eventEvidence,
                        hostName: result.hostName,
                        dstIP: result.dst_ip,
                        suffer_ip: result.suffer_ip,
                        solution: result.solution,
                        analyze_suggest: result.analyze_suggest,
                        suggest: result.suggest
                    };
                    acc.push(data_json);
                    raw_alert += 1;
                }
                if (
                    DecoderName == 'checkpoint-harmony-email-saas' ||
                    DecoderName == 'checkpoint-infinity-portal-saas'
                ) {
                    fieldNames = ['app_id', 'id', 'confidence_level_int', 'tenant_id', 'rule_id'];
                    result['time'] = result['time'].split('.')[0];
                    fieldNames.forEach((field) => {
                        if (result.hasOwnProperty(field)) {
                            delete result[field];
                        }
                    });
                    acc.push(result);
                }

                if (DecoderName == 'threatbook-tdp') {
                    acc.push({
                        timestamp: result['timeStr'],
                        assets_machine: result['assets_machine'],
                        dest_assets_machine: result['dest_assets_machine'],
                        type: result['threat']['type'],
                        name: result['threat']['name'],
                        msg: result['threat']['msg'],
                        payload: result['threat']['payload'],
                        reqs_header: result['net']['http']['reqs_header'].replace(/[\r\n]+/g, ' '),
                        reqs_line: result['net']['http']['reqs_line'],
                        resp_header: result['net']['http']['resp_header'].replace(/[\r\n]+/g, ' '),
                        resp_line: result['net']['http']['resp_line'],
                        status: result['net']['http']['status'],
                        tdp_url: result['tdp_url']
                    });
                }
                if (DecoderName == 'bigdata-hdfs-cef' || DecoderName == 'bigdata-hive-cef') {
                    let data_json = {
                        timestamp: logArray.slice(0, 3).join(' '),
                        reqUser: result.reqUser ? result.reqUser : undefined,
                        access: result.access ? result.access : undefined,
                        action: result.action ? result.action : undefined,
                        cliIP: result.cliIP ? result.cliIP : undefined,
                        reason: result.reason ? result.reason : undefined,
                        resType: result.resType ? result.resType : undefined,
                        reqData: result.reqData ? result.reqData : undefined,
                        result: result['result'] ? result['result'] : undefined,
                        event_count: result.event_count ? result.event_count : undefined
                    };
                    acc.push(data_json);
                    raw_alert += 1;
                }
                if (DecoderName == 'workday') {
                    let workday = result['workday'];
                    acc.push({
                        timestamp: workday['Sign-on_Time'],
                        Signon_IP_Address: workday['Signon_IP_Address'],
                        System_Account: workday['System_Account'],
                        log_type: workday['log_type'],
                        Device_Type: workday['Device_Type'],
                        Authentication_Type: workday['Authentication_Type'],
                        Authentication_Failure_Message: workday['Authentication_Failure_Message']
                    });
                    console.log(acc);
                }
                if (DecoderName == 'hkgi_application_log') {
                    acc.push({
                        timestamp: result['timestamp'],
                        event_id: result['event_id'],
                        event_type: result['event_type'],
                        user: result['user'],
                        client_ip: result['client_ip'],
                        route: result['route'],
                        request_method: result['request_method'],
                        status_code: result['status_code'],
                        model: result['model'],
                        field_user_name: result['field_user_name'],
                        field_email: result['field_emailss'],
                        field_display_name: result['field_display_name'],
                        field_status: result['field_status'],
                        field_created_by: result['field_created_by'],
                        field_emailotp_enabled: result['field_emailotp_enabled'],
                        auth_step: result['auth_step'],
                        failure_reason_code: result['failure_reason_code'],
                        object_id: result['object_id'],
                        field_created_by: result['field_created_by']
                    });
                    console.log(acc);
                }
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        let desc = `Observed ${summary.split(']').at(-1)}\n`;

        let alertDescriptions;
        if (DecoderName == 'workday') {
            alertDescriptions = aggregateDescription(alertInfo, desc);
        } else {
            alertDescriptions = [];
            for (const info of alertInfo) {
                desc = `Observed ${summary.split(']').at(-1)}\n`;
                Object.entries(info).forEach(([index, value]) => {
                    if (value && value !== 0 && (!Array.isArray(value) || value.length > 0)) {
                        if (index == 'time' || index == 'createtime') {
                            desc += `createtime(<span class="red_highlight">GMT</span>): ${value}\n`;
                        } else if (index == 'timestamp') {
                            desc += `createtime(<span class="red_highlight">GMT+8</span>): ${value}\n`;
                        } else {
                            desc += `${index}: ${value}\n`;
                        }
                    }
                });
                alertDescriptions.push(desc);
            }
        }

        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function NetsKopeAlertHandler(...kwargs) {
    const { rawLog, summary, DecoderName } = kwargs[0];
    var raw_alert = 0;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                if (DecoderName == 'netskope') {
                    const regex =
                        /"[^"]*"|\b(?:POST|GET|PUT|DELETE)\b|\b(?:https?|TLSv\d\.\d)\b|\b(?:\d{1,3}\.){3}\d{1,3}\b|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b|\b(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}\b|\b\d{3}\b|[A-Z]{2}|\b(?:Block|No\sBlock|Allow)\b|(?:Aug|Sep|Oct|Nov|Dec)\s+\d+\s+\d{2}:\d{2}:\d{2}/g;
                    // const regex = /"[^"]*"|\b(?:POST|GET|PUT|DELETE)\b|\b(?:https?|TLSv\d\.\d)\b|\b(?:\d{1,3}\.){3}\d{1,3}\b|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b|\b(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}\b|\b\d{3}\b|[A-Z]{2}|(?:Aug|Sep|Oct|Nov|Dec)\s+\d+\s+\d{2}:\d{2}:\d{2}/g;
                    const blocks = log.match(regex);
                    console.log(blocks);
                    let result = {
                        createtime: blocks[0],
                        source_ip: blocks[1],
                        des_ip: blocks[32],
                        User: blocks[2],
                        content_type: blocks[6],
                        status_code: blocks[7],
                        Geo_location: blocks[11],
                        host: blocks[46],
                        sni: blocks[33],
                        ua: blocks[5],
                        alert_name: blocks[29]
                        // 'action': blocks[28],
                    };
                    acc.push(result);
                }
                if (DecoderName == 'mcafee_security_manager') {
                    // 定义正则表达式，使用命名捕获组提取核心字段
                    const regex =
                        /^\w+\s+\d+\s+[\d:]+\s+SyslogAlertForwarder:\s+(?<event_time>\w+\s+\d+,\s+\d+\s+[\d:]+)\s+:\s+\w+\s+detected\s+(?<direction>\w+)\s+attack\s+(?<protocol>\w+):\s+(?<vuln_name>.+?)\s*\(severity\s*=\s*(?<severity>\w+)\)\.\s+(?<src_ip>[\d.]+):(?<src_port>\d+)\s+->\s+(?<dst_ip>[\d.]+):(?<dst_port>\d+)\s+\(result\s*=\s*(?<result>\w+)\)/;
                    const match = log.match(regex);

                    if (match) {
                        // 直接获取键值对对象
                        const result = match.groups;
                        console.log(result);
                        acc.push(result);
                    } else {
                        console.log('未匹配到关键信息');
                    }
                }
                if (DecoderName == 'windows') {
                    const result = {};
                    const headerMatch = log.match(/^([\d\s\w:]+)\s+WinEvtLog:.*?AUDIT_FAILURE\((\d+)\)/);
                    if (headerMatch) {
                        result['Time'] = headerMatch[1];
                        result['EventID'] = headerMatch[2];
                        result['Status'] = 'AUDIT_FAILURE';
                    }
                    const pairs = [
                        'User Name',
                        'User ID',
                        'Service Name',
                        'Pre-Authentication Type',
                        'Failure Code',
                        'Client Address'
                    ];
                    pairs.forEach((key) => {
                        const regex = new RegExp(`${key}:\\s*([^\\s]+)`, 'i');
                        const match = log.match(regex);
                        if (match) {
                            result[key] = match[1].replace(/[%{}]/g, ''); // 清理特殊字符
                        }
                    });
                    if (result['Failure Code'] === '0x19') {
                        result['Failure Meaning'] = 'Additional pre-authentication required (Typical in Kerberos)';
                    }
                    // 2. #011 分割后直接匹配 Key=Value
                    if (result && Object.keys(result).length == 0) {
                        let log_dict = {};
                        const timeMatch = log.match(/^(\w+\s+\d+\s+[\d:]+)\s+/);
                        if (timeMatch) {
                            result['Time'] = timeMatch[1];
                        }
                        const remaining = log.slice(timeMatch[0].length);
                        remaining.split('#011').forEach((segment) => {
                            const match = segment.match(/^([^=]+)=(.*)$/s);
                            if (match) {
                                log_dict[match[1].trim()] = match[2].trim();
                            }
                        });
                        result['AgentLogFile'] = log_dict['AgentLogFile'];
                        result['Computer'] = log_dict['Computer'];
                        result['OriginatingComputer'] = log_dict['OriginatingComputer'];
                        result['User'] = log_dict['User'];
                        result['EventID'] = log_dict['EventID'];
                        result['Level'] = log_dict['Level'];
                        result['Message'] = log_dict['Message'];
                    }
                    console.log('===windows', result);
                    acc.push(result);
                }
                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }

    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const prefix = `Observed ${summary}\n`;
        let alertDescriptions = aggregateDescription(alertInfo, prefix);
        const alertMsg = alertDescriptions.join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function GoogleAlertHandler(...kwargs) {
    const { rawLog, summary, DecoderName } = kwargs[0];
    var raw_alert = 0;
    function escapeJsString(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;');
    }
    let messages = '';
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                let result = {};
                if (DecoderName == 'playtechevents') {
                    let Event = JSON.parse(log)['PlayTech']['Event'];
                    let RenderedDescription = Event.RenderedDescription;
                    const content = (RenderedDescription || '').replace(/^"|"$/g, '');
                    const lines = content.split(/\t/);
                    const message = lines[0] || '';
                    if (message != '') {
                        messages += (RenderedDescription || '')
                            .replace(/^"|"$/g, '')
                            .replace(/ \t/g, '\r\n\t')
                            .replace(/  /g, '\r\n');
                        messages +=
                            '\n--------------------------------------------------------------------------------------\n';
                    }
                    result = {
                        createtime: Event.TimeGenerated.split('.')[0] + 'Z',
                        hostname: Event.Computer,
                        EventID: Event.EventID,
                        EventLevelName: Event.EventLevelName,
                        message: message.split('.')[0]
                    };
                    acc.push(result);
                }
                if (DecoderName == 'google-api-json') {
                    let log_ = JSON.parse(log);
                    let result;
                    if (log_.hasOwnProperty('reports')) {
                        let report = log_['reports'];
                        const dict = report.events.parameters.reduce((acc, item) => {
                            acc[item.name] = item.value;
                            return acc;
                        }, {});
                        result = {
                            createtime: report.id.time ? report.id.time.split('.')[0] : undefined,
                            actor: report.actor.email ? report.actor.email : undefined,
                            ipAddress: report.ipAddress ? report.ipAddress : undefined,
                            events_name: report.events.name ? report.events.name : undefined,
                            USER_EMAIL: dict.USER_EMAIL ? dict.USER_EMAIL : undefined,
                            ROLE_NAME: dict.ROLE_NAME ? dict.ROLE_NAME : undefined
                        };
                    } else {
                        let alert = log_['alerts'];
                        let data = alert['data']['ruleViolationInfo'];
                        result = {
                            createtime: alert.createTime ? alert.createTime.split('.')[0] : undefined,
                            trigger: data.trigger ? data.trigger : undefined,
                            dataSource: data.dataSource ? data.dataSource : undefined,
                            recipients: data.recipients ? JSON.stringify(data.recipients) : undefined,
                            resourceInfo: data.resourceInfo ? JSON.stringify(data.resourceInfo) : undefined,
                            securityLink: alert.securityInvestigationToolLink
                                ? alert.securityInvestigationToolLink
                                : undefined
                        };
                    }
                    acc.push(result);
                }
                if (DecoderName == 'cloudflare-json') {
                    let alert = JSON.parse(log)['cloudflare'];
                    alert['time'] = formatCurrentDateTime(alert['EdgeStartTimestamp'] / 1000000, DecoderName);
                    alert = Object.fromEntries(
                        Object.entries(alert).filter(([key, value]) => {
                            if (key.includes('stamp')) return false;
                            if (value === '') return false;
                            if (
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value) &&
                                Object.keys(value).length === 0
                            ) {
                                return false;
                            }
                            return true;
                        })
                    );
                    alert['ClientRequestURI'] = escapeJsString(
                        decodeURIComponent(alert['ClientRequestURI'].replace(/\+/g, ' '))
                    );
                    acc.push(alert);
                    console.log('===', alert);
                }
                if (DecoderName == 'watchtowr-json') {
                    let watchtowr = JSON.parse(log)['watchtowr'];
                    let wt_poi = JSON.parse(log)['wt_poi'];
                    let wt_hunt = JSON.parse(log)['wt_hunt'];
                    if (watchtowr) {
                        result['createtime'] = watchtowr['created_at'].split('.')[0] + 'Z';
                        result['title'] = watchtowr['title'];
                        result['impact'] = watchtowr['impact'];
                        result['evidence'] = escapeJsString(watchtowr['evidence']);
                        result['recommendation'] = watchtowr['recommendation'];
                        result['references'] = watchtowr['references'];
                    }
                    if (wt_poi) {
                        result['createtime'] = wt_poi['discoveryDate'];
                        result['name'] = wt_poi['name'];
                        result['type'] = wt_poi['type'];
                        result['url'] = wt_poi['url'];
                        result[wt_poi['assetType']] = wt_poi['assetName'];
                    }
                    if (wt_hunt) {
                        result['createtime'] = wt_hunt['created_at'].split('.')[0] + 'Z';
                        result['total_findings'] = wt_hunt['total_findings'];
                        result['hunt_request_type'] = wt_hunt['hunt_request_type'];
                        result['description'] = wt_hunt['description'];
                        result['hypothesis'] = wt_hunt['hypothesis'];
                        result['status'] = wt_hunt['status'];
                    }
                    acc.push(result);
                }
                if (DecoderName == 'prisma-runtime-security') {
                    let runtime = JSON.parse(log)['runtime'];
                    result = {
                        createtime: runtime.time,
                        hostname: runtime.hostname,
                        msg: runtime.msg,
                        url: runtime.url,
                        requestHost: runtime.requestHost,
                        userAgent: runtime.userAgentHeader,
                        srcip: runtime.subnet,
                        country: runtime.country,
                        statusCode: runtime.statusCode,
                        containerName: runtime.containerName,
                        provider: runtime.provider,
                        protection: runtime.protection
                    };
                    acc.push(result);
                }
                if (DecoderName == 'playtechsecurityevents') {
                    let PTSE = JSON.parse(log)['PlayTechSecurityEvents'];
                    result = {
                        createtime: PTSE.TimeGenerated,
                        EventSourceName: PTSE.EventSourceName,
                        Computer: PTSE.Computer,
                        AccountType: PTSE.AccountType,
                        Account: PTSE.Account,
                        Activity: PTSE.Activity,
                        ParentProcessName: PTSE.ParentProcessName,
                        CommandLine: PTSE.CommandLine,
                        SourceSystem: PTSE.SourceSystem,
                        TargetAccount: PTSE.TargetAccount,
                        TargetUserSid: PTSE.TargetUserSid,
                        WorkstationName: PTSE.WorkstationName,
                        IpAddress: PTSE.IpAddress
                    };
                    acc.push(result);
                }
                if (DecoderName == 'aws-keycloak') {
                    // console.log('===message', log);
                    let aws_message = JSON.parse(log)['aws']['message'];
                    let message = JSON.parse(aws_message)['message'];
                    aws_message = JSON.parse(aws_message);
                    console.log('===message', aws_message);
                    const regex = /(\w+)="([^"]*)"/g;

                    // 使用 matchAll 获取所有匹配项并转换为对象
                    let parsedData = Object.fromEntries(
                        [...message.matchAll(regex)].map((match) => [match[1], match[2]])
                    );
                    result = {
                        timestamp: aws_message['timestamp'].split('.')[0], // 添加时间字段（ISO 8601 格式）
                        hostName: aws_message['hostName'],
                        processName: aws_message['processName'],
                        ...parsedData // 展开之前解析好的字典
                    };

                    acc.push(result);
                }
                if (DecoderName == 'okta') {
                    let okta = JSON.parse(log)['okta'];
                    result = {
                        'timestamp(GMT)': okta['published'].split('.')[0], // 添加时间字段（ISO 8601 格式）
                        'displayMessage': okta.displayMessage,
                        'eventType': okta.eventType,
                        'result': okta.outcome.result,
                        'requestUri': okta.debugContext.debugData.requestUri,
                        'userAgent': okta.client.userAgent.rawUserAgent,
                        'ipAddress': okta.client.ipAddress,
                        'city': okta.client.geographicalContext.city,
                        'country': okta.client.geographicalContext.country,
                        'uuid': okta.uuid
                    };
                    console.log(result);
                    acc.push(result);
                }
                if (summary.toLocaleLowerCase().includes('infrasys')) {
                    let infrasys = JSON.parse(log)['infrasys'];
                    result = {
                        created: infrasys['created'],
                        alog_user_id: infrasys['alog_user_id'],
                        alog_desc: infrasys['alog_desc']
                    };

                    acc.push(result);
                }
                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        let alertDescriptions;
        let desc = `Observed ${summary.split(']').at(-1)}\n`;
        if (summary.toLocaleLowerCase().includes('infrasys')) {
            alertDescriptions = aggregateDescription(alertInfo, desc);
        } else {
            alertDescriptions = [];
            for (const info of alertInfo) {
                desc = `Observed ${summary.split(']').at(-1)}\n`;
                Object.entries(info).forEach(([index, value]) => {
                    if (value !== undefined && value !== '' && index != 'Summary') {
                        if (index == 'createtime') {
                            desc += `<strong>createtime(<span class="red_highlight">GMT</span>):</strong> ${value}\n`;
                        } else {
                            desc += `<strong>${index}:</strong> ${value}\n`;
                        }
                    }
                });
                alertDescriptions.push(desc);
            }
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }

    function showWinevent() {
        showDialog(messages);
    }
    addButton('generateDescription', 'Description', generateDescription);
    if (messages != '' && DecoderName == 'playtechevents') {
        addButton('showWinevent', 'win_event', showWinevent);
    }
}

function GemsAlertHandler(...kwargs) {
    const { rawLog, summary, DecoderName } = kwargs[0];
    var raw_alert = 0;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                if (DecoderName == 'kes') {
                    let lines = log.split(/\\r\\n/);
                    let host_info = '';
                    if (lines[0].includes(' - ')) {
                        const match = lines[0].match(/hdn="([^"]+)"\s+hip="([^"]+)"/);
                        if (match) {
                            console.log('hdn:', match[1]);
                            console.log('hip:', match[2]);
                            host_info = `\nHostDnsName:${match[1]}\nHostIp:${match[2]}\n`;
                        }
                        lines[0] = lines[0].split(' - ')[0];
                    }
                    console.log('===lines', lines);
                    let res = lines.join('\n');
                    res += host_info;
                    acc.push(res);
                } else {
                    let gems = JSON.parse(log)['gems2'];
                    let result = {};
                    if (gems['log_type'] == 'authentication') {
                        result['createtime'] = gems['timestamp'].split('.')[0] + 'Z';
                        result['eventType'] = gems['eventType'];
                        result['eventStatus'] = gems['eventStatus'];
                        result['userId'] = gems['userId'];
                        result['ipAddress'] = gems['ipAddress'];
                        result['deviceId'] = gems['deviceId'];
                    }
                    if (gems['log_type'] == 'audit') {
                        result['createtime'] = gems['timestamp'].split('.')[0] + 'Z';
                        result['employeeId'] = gems['employeeId'];
                        result['employeeName'] = gems['employeeName'];
                        result['department'] = gems['department'];
                        result['roleFrom'] = gems['roleFrom']['id'];
                        result['roleTo'] = gems['roleTo']['id'];
                        result['modifiedBy'] = gems['modifiedBy'];
                        result['modifiedByName'] = gems['modifiedByName'];
                    }
                    acc.push(result);
                }

                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        let alertDescriptions = [];
        let desc = `Observed ${summary.split(']').at(-1)}\n`;
        if (summary.toLocaleLowerCase().includes('gems2')) {
            alertDescriptions = aggregateDescription(alertInfo, desc);
        } else {
            for (const info of alertInfo) {
                desc = `Observed ${summary.split(']').at(-1)}\n`;
                if (typeof info === 'object') {
                    Object.entries(info).forEach(([index, value]) => {
                        if (value !== undefined) {
                            if (index == 'createtime') {
                                desc += `<strong>createtime(<span class="red_highlight">GMT</span>):</strong> ${value}\n`;
                            } else {
                                desc += `<strong>${index}:</strong> ${value}\n`;
                            }
                        }
                    });
                } else {
                    desc += info + '\n';
                }
                alertDescriptions.push(desc);
            }
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function SplunkAlertHandler(...kwargs) {
    const { rawLog, summary, DecoderName } = kwargs[0];
    var raw_alert = 0;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                const cleanLog = log.replace(/\u00A0/g, ' ');
                const patterns = {
                    time: /identifiedAt\s*:\s*(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})/,
                    agentComputerName: /agentComputerName\s*:\s*([\w-]+)/,
                    accountName: /accountName\s*:\s*([^,\s]+)/, // 租户/账号名称
                    siteName: /siteName\s*:\s*([^,\s]+)/, // 站点名称
                    groupName: /groupName\s*:\s*([^,\s]+)/,
                    agentOsRevision: /agentOsRevision\s*:\s*([^,]+)/, // 操作系统详细版本
                    externalIp: /externalIp\s*:\s*([\d.]+)/, // 代理公网/出口IP
                    processUser: /processUser\s*:\s*([^,]+)/,
                    threat: /description\s*:\s*([^,]+)/,
                    originator: /originatorProcess\s*:\s*([\w.]+)/,
                    cmd: /maliciousProcessArguments\s*:\s*([^,]+)/,
                    filePath: /filePath\s*:\s*([^,]+)/,
                    sha256: /sha256\s*:\s*([a-f0-9]{64})/,
                    mitigationStatus: /mitigationStatusDescription\s*:\s*([^,]+)/,
                    classification: /classification\s*:\s*([^,\s]+)/, // 威胁分类（如挖矿程序）
                    confidenceLevel: /confidenceLevel\s*:\s*([^,\s]+)/, // 可信度/置信度
                    incidentStatus: /incidentStatusDescription\s*:\s*([^,\s]+)/, // 处置状态
                    threatName: /threatName\s*:\s*([^,]+)/, // 威胁程序名称
                    sha1: /sha1\s*:\s*([a-f0-9]{40})/, // 文件 SHA1 哈希
                    fileSize: /fileSize\s*:\s*(\d+)/, // 文件大小(Byte)
                    detectionType: /detectionType\s*:\s*([^,\s]+)/ // 检测类型（动态/静态）
                };

                let result = {};

                const allIps = cleanLog.match(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g);
                // 去重：利用 Set 去掉重复提取的 IP
                result.agentIpV4s = allIps ? [...new Set(allIps)] : [];

                const primaryIpMatch = cleanLog.match(/agentIpV4\s*:\s*([\d.]+)/);
                result.agentprimaryIp = primaryIpMatch ? primaryIpMatch[1] : 'Not Found';

                for (let key in patterns) {
                    const match = cleanLog.match(patterns[key]);
                    if (match) {
                        let value = match[1].trim().replace(/^["']|["']$/g, '');
                        result[key] = key === 'time' ? `${value}Z` : value;
                    } else {
                        result[key] = 'Not Found';
                    }
                }
                acc.push(result);

                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        const alertDescriptions = [];
        for (const info of alertInfo) {
            let desc = `Observed ${summary.split(']').at(-1)}\n`;
            if (typeof info === 'object') {
                Object.entries(info).forEach(([index, value]) => {
                    if (value !== undefined && value !== 'null') {
                        if (index == 'time') {
                            desc += `<strong>time(<span class="red_highlight">GMT</span>):</strong> ${value}\n`;
                        } else {
                            desc += `<strong>${index}:</strong> ${value}\n`;
                        }
                    }
                });
            } else {
                desc += info + '\n';
            }
            alertDescriptions.push(desc);
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function NoLogAlertHandler(...kwargs) {
    let { summary } = kwargs[0];
    function generateDescription() {
        let alertDescriptions = '';
        if (summary.includes(']')) {
            alertDescriptions += `Observed ${summary.split(']')[1]}\n`;
        } else {
            alertDescriptions += `Observed ${summary}\n`;
        }
        let log_source = $('#customfield_10204-val').text().trim();
        if (log_source.includes('Hide')) {
            console.log('===', log_source.split(' '));
            let log_source_arr = [
                ...new Set(
                    log_source
                        .split(' ')
                        .map((item) => item.trim())
                        .filter((item) => item !== '')
                )
            ];
            console.log('===', log_source_arr[1].split('\n'));
            log_source_arr[1].split('\n').forEach((item) => {
                alertDescriptions += `\nLog Source: ${item}`;
                alertDescriptions += `\nlast received time:\n`;
            });
        } else {
            console.log('===', log_source);
            alertDescriptions += `\nLog Source: ${log_source}`;
            alertDescriptions += `\nlast received time:\n`;
        }
        showDialog(alertDescriptions);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function LLA_CS_AlertHandler(DecoderName, logsourcedomain) {
    let ORG = $('#customfield_10002-val').text().trim();
    let Org_none = ORG.split(' ')[ORG.split(' ').length - 1] == 'None';
    const elements = document.querySelectorAll('.user-hover.user-avatar');
    const userList = ['kitty li', 'anson cho', 'ray tan', 'philip ng'];
    let ClientComment = false;
    for (const dataItem of userList) {
        if (elements[0].textContent.toLowerCase().includes(dataItem.toLowerCase())) {
            ClientComment = true;
            break;
        }
    }

    //判断工单是否升级，
    if (Org_none && DecoderName == 'crowdstrike_cef') {
        $('#opsbar-opsbar-transitions').on('click', () => {
            let userConfirmed = confirm(
                `${logsourcedomain.toUpperCase()}的所有 Crowdstrike 告警均需要升级，即使是误报也需要升级`
            );
        });
    } else if (Org_none && summary.toLowerCase().includes('checkpoint harmony')) {
        $('#opsbar-opsbar-transitions').on('click', () => {
            confirm(`${logsourcedomain.toUpperCase()}的所有 Checkpoint Harmony 告警均需要升级，即使是误报也需要升级`);
        });
    } else {
        if (!ClientComment) {
            $('#opsbar-opsbar-transitions').on('click', () => {
                let userConfirmed = confirm(
                    '只有这四个客户回复philip.ng,ray.tan,anson.cho,kitty.li,才可关单,若以上四个客户已允许close，可忽略此提示'
                );
            });
        }
    }
}

function MMB_AlertHandler() {
    const cachedMappingContent = GM_getValue('cachedMappingContent', null);

    function generateDescription() {
        let srcip, dstip;
        let tt = false;
        let base_url = `https://${cachedMappingContent['kkb_url']}/app/discover#/view/60ea2870-331e-11f1-8709-63db1cd27961`;
        let start = base_url + `?_g=(filters:!(`;
        let kibana = $('#field-customfield_10308 .flooded').text().trim().split('\n')[0];
        let index = `wazuh-archives-3.x-${cachedMappingContent['mmb']}-*`;

        const match_src = kibana.match(/data\.srcip:&#39;((\d{1,3}\.){3}\d{1,3})/);
        srcip = match_src ? match_src[1] : null;
        if (srcip) {
            start += `('$state':(store:appState),meta:(index:'${index}',type:phrases,key:data.srcip,value:'${srcip}'),query:(match_phrase:(data.srcip:'${srcip}')))`;
            tt = true;
        }
        const match_dst = kibana.match(/data\.dstip:&#39;((\d{1,3}\.){3}\d{1,3})/);
        dstip = match_dst ? match_dst[1] : null;
        if (dstip) {
            if (tt) {
                start += ',';
            }
            start += `('$state':(store:appState),meta:(index:'${index}',type:phrases,key:data.dstip,value:'${dstip}'),query:(match_phrase:(data.dstip:'${dstip}')))`;
        }
        start += '),refreshInterval:(pause:!t,value:3600000),time:(from:now-7d/d,to:now))';

        if (!dstip && !srcip) {
            const output = kibana.replace(/from:&#39;[^&]+&#39;,to:&#39;[^&]+&#39;/g, 'from:now-7d%2Fd,to:now');
            const textarea = document.createElement('textarea');
            textarea.innerHTML = output;
            textarea.value = textarea.value.replace('wazuh-alerts-3.x-*', index);
            textarea.value = textarea.value.replace(/^[^?]+/, base_url);
            console.log('hello', textarea.value);
            window.open(textarea.value, '_blank');
        } else {
            window.open(start, '_blank');
        }
        console.log('===', start);
    }
    addButton('MMA', 'MMA', generateDescription);
}

function WebAttackAlertHandler(...kwargs) {
    const { rawLog, summary } = kwargs[0];
    var raw_alert = 0;
    function parseLog(rawLog) {
        const alertInfo = rawLog.reduce((acc, log) => {
            try {
                if (log.length == 0) {
                    return acc;
                }
                let result = '';
                const jsonString = log.match(/{.*}/);
                if (jsonString) {
                    result = JSON.parse(jsonString);
                }
                console.log('===result', result);
                if (Object.hasOwn(result, 'aws')) {
                    const aws = result['aws'];
                    acc.push({
                        'EventTime': formatCurrentDateTime(aws?.timestamp, 'xxx'),
                        'action': aws?.action || aws?.action,
                        'clientIp': aws?.httpRequest?.clientIp,
                        'country': aws?.httpRequest?.country,
                        'uri': aws?.httpRequest?.uri,
                        'host': aws?.httpRequest?.host,
                        'domain': aws?.domain,
                        'src_ip': aws?.src_ip,
                        'dst_ip': aws?.dst_ip,
                        'dst_port': aws?.dst_port,
                        'req_path': aws?.req_path,
                        'req_size': aws?.req_size,
                        'rsp_code': aws?.rsp_code,
                        'user_agent': aws?.user_agent,
                        'x_forwarded_for': aws?.x_forwarded_for,

                        'original_referer': aws?.original_referer,
                        'User-Agent': Array.isArray(aws?.httpRequest?.headers)
                            ? aws.httpRequest.headers.find((h) => h.name.toLowerCase() === 'user-agent')?.value
                            : Object.entries(aws?.httpRequest?.headers || {}).find(
                                  ([k]) => k.toLowerCase() === 'user-agent'
                              )?.[1],
                        'Referer': Array.isArray(aws?.httpRequest?.headers)
                            ? aws.httpRequest.headers.find((h) => h.name.toLowerCase() === 'referer')?.value
                            : Object.entries(aws?.httpRequest?.headers || {}).find(
                                  ([k]) => k.toLowerCase() === 'referer'
                              )?.[1]
                    });
                }
                if (Object.hasOwn(result, 'alicloud')) {
                    const alicloud = result['alicloud'];
                    acc.push({
                        EventTime: alicloud.time,
                        request_uri: alicloud.request_uri,
                        host: alicloud.host,
                        status: alicloud.status,
                        body_bytes_sent: alicloud.body_bytes_sent,
                        src_ip: alicloud.src_ip,
                        http_user_agent: alicloud.http_user_agent,
                        http_referer: alicloud.http_referer,
                        request_method: alicloud.request_method,
                        user_id: alicloud.user_id,
                        content_type: alicloud.content_type,
                        final_action: alicloud.final_action
                    });
                }
                const regex = /(\b\w+=)([^=\s].*?)(?=\s+\w+=|$)/g;
                let match;
                const matches = {};
                while ((match = regex.exec(log)) !== null) {
                    let item = match[0].split('=');
                    matches[item[0]] = item.slice(1, item.length).join('=');
                }
                if (log.includes('Incapsula')) {
                    let data_json = {
                        requestClientApplication: matches.requestClientApplication
                            ? matches.requestClientApplication
                            : undefined,
                        request: matches.request ? matches.request : undefined,
                        requestMethod: matches.requestMethod ? matches.requestMethod : undefined,
                        postbody: matches.postbody ? matches.postbody : undefined,
                        qstr: matches.qstr ? matches.qstr : undefined,
                        act: matches.act ? matches.act : undefined,
                        sip: matches.sip ? matches.sip : undefined,
                        spt: matches.spt ? matches.spt : undefined,
                        xff: matches.xff ? matches.xff : undefined,
                        cpt: matches.cpt ? matches.cpt : undefined,
                        src: matches.src ? matches.src : undefined
                    };
                    data_json[matches.cs9Label] = matches.cs9 ? matches.cs9 : undefined;
                    acc.push(data_json);
                }
                raw_alert += 1;
            } catch (error) {
                console.log(`Error: ${error}`);
            }
            return acc;
        }, []);
        return alertInfo;
    }
    const alertInfo = parseLog(rawLog);
    const num_alert = $('#customfield_10300-val').text().trim();
    if (raw_alert < num_alert) {
        AJS.banner({
            body: `Number Of Alert : ${num_alert}, Raw Log Alert : ${raw_alert} Raw log information is Not Complete, Please Get More Alert Information From Elastic.\n`
        });
    }
    function generateDescription() {
        let alertDescriptions = [];
        let desc = `Observed ${summary.split(']').at(-1)}\n`;
        if (summary.toLocaleLowerCase().includes('gems2')) {
            alertDescriptions = aggregateDescription(alertInfo, desc);
        } else {
            for (const info of alertInfo) {
                desc = `Observed ${summary.split(']').at(-1)}\n`;
                if (typeof info === 'object') {
                    Object.entries(info).forEach(([index, value]) => {
                        if (value !== undefined) {
                            if (index == 'createtime') {
                                desc += `<strong>createtime(<span class="red_highlight">GMT</span>):</strong> ${value}\n`;
                            } else {
                                desc += `<strong>${index}:</strong> ${value}\n`;
                            }
                        }
                    });
                } else {
                    desc += info + '\n';
                }
                alertDescriptions.push(desc);
            }
        }
        const alertMsg = [...new Set(alertDescriptions)].join('\n');
        showDialog(alertMsg);
    }
    addButton('generateDescription', 'Description', generateDescription);
}

function RealMonitorMe() {
    let ORG = $('#customfield_10002-val').text().trim();
    let status = $('#opsbar-transitions_more').text().trim();
    if ($('#customfield_10302-val').text().trim().includes('\n')) {
        let rules = $('#customfield_10302-val').text().trim().split(' \n')[1].split('\n');
        if (rules.length - 1 >= 3 && status == 'Work in progress') {
            confirm(
                `检测到该工单的RuleName有${
                    rules.length - 1
                }个，(如果同一张tickets出现三个告警及以上，需要往cortex群里发，如果是误报请描述原因，谢谢)`
            );
        }
    }
    const intervalId = setInterval(() => {
        var element_one = document.getElementById('opsbar-opsbar-transitions');
        var first = element_one ? element_one.textContent || element_one.innerText : null;
        if (first == 'Resolved') {
            clearInterval(intervalId);
        }
        if (first == 'Waiting for customer' && ORG.split(' ')[ORG.split(' ').length - 1] == 'None') {
            console.log('===发生了改变', first);
            confirm('请注意,该工单变为Waiting for customer,请检查该工单是否已添加ORG');
            first = 'Waiting for customer';
            clearInterval(intervalId);
        }
    }, 500);
}

function formatCurrentDateTime(dateStr, decoder_name) {
    console.log('===', dateStr, decoder_name);
    if (dateStr) {
        var date = new Date(dateStr);
        var localOffset = date.getTimezoneOffset();
        if (['impervainc_cef', 'checkpoint_cef', 'darktrace-json', 'cloudflare-json', 'xxx'].includes(decoder_name)) {
            var targetDate = new Date(date.getTime() + (480 + localOffset) * 60000);
        } else {
            var targetDate = new Date(date.getTime() + (960 + localOffset) * 60000);
        }
        var year = targetDate.getFullYear();
        var month = ('0' + (targetDate.getMonth() + 1)).slice(-2);
        var day = ('0' + targetDate.getDate()).slice(-2);
        var hours = ('0' + targetDate.getHours()).slice(-2);
        var minutes = ('0' + targetDate.getMinutes()).slice(-2);
        var seconds = ('0' + targetDate.getSeconds()).slice(-2);
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
    const pad = (num) => (num < 10 ? '0' : '') + num;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const date_ = new Date();

    const day_ = date_.getDate();
    const month_ = months[date_.getMonth()];
    const year_ = date_.getFullYear().toString().slice(-2); // 取最后两位
    const hours_ = date_.getHours();
    const minutes_ = date_.getMinutes();
    const ampm = hours_ >= 12 ? 'PM' : 'AM';
    const hour = hours_ % 12 || 12; // Convert to 12-hour format and handle 0 case

    return `${pad(day_)}/${month_}/${year_} ${pad(hour)}:${pad(minutes_)} ${ampm}`;
}

function MonitorDev() {
    function formatDate() {
        const date = new Date();
        const day = String(date.getDate()).padStart(2, '0'); // 日期补齐两位数
        const month = date.toLocaleString('en-US', { month: 'short' }); // 获取月份缩写
        const year = String(date.getFullYear()).slice(-2); // 取年份的后两位

        let hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';

        hours = hours % 12; // 将24小时制转换为12小时制
        hours = hours ? hours : 12; // 如果是0点，将其转换为12
        hours = String(hours).padStart(2, '0'); // 补齐小时为两位数

        return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
    }
    let white = JSON.parse(localStorage.getItem('whitelist'));

    if (window.location.href.includes('/portal/2/create')) {
        const interval = setInterval(() => {
            var iframe = document.getElementById('rw_iframe');
            var iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
            var element = iframeDocument.getElementById('summary');
            if (window.location.href.includes('451') && element) {
                let summary = 'Delete Agent ' + white['summary'].split('Agent')[0];
                iframeDocument.getElementById('summary').value = summary;
                iframeDocument.getElementById('customfield_14601').value = formatDate();
                iframeDocument.getElementById('customfield_14600').value = formatDate();
                clearInterval(interval);
            }
            if (window.location.href.includes('206') && element) {
                let summary = 'Whitelist ' + white['summary'].replace('Wazuh', white['LogSourceDomain']);
                iframeDocument.getElementById('summary').value = summary;
                iframeDocument.getElementById('customfield_14601').value = formatDate();
                iframeDocument.getElementById('customfield_14600').value = formatDate();
                iframeDocument.getElementById('customfield_14610').value = 'Yes';
                iframeDocument.getElementById('customfield_14609').value = 'Yes';
                iframeDocument.getElementById('customfield_14608').value = 'Yes';
                clearInterval(interval);
            }
        }, 600);
    }
    let cachedEntry = GM_getValue('cachedEntry', null);
    if (window.location.href.includes('/servlet/desk/portal/2') && window.location.href.includes('DEV')) {
        if (window.location.href.includes(cachedEntry['hk'])) {
            window.location.href = `${cachedEntry['hk']}/browse/` + window.location.href.split('portal/2/')[1];
        }

        localStorage.setItem('Dev_link', window.location.href.split('portal/2/')[1]);
    }
    if (window.location.href.includes(localStorage.getItem('Dev_link'))) {
        document.getElementById('edit-issue').click();
        const interval = setInterval(() => {
            const components = document.querySelector('#components-textarea');
            if (components) {
                $('#components-textarea').val(white['Component']);
                $('#components-textarea').click();
                $('#issuelinks-issues-textarea').val(white['MSS'].split('browse/')[1]);
                $('#tab-0').click();
                localStorage.removeItem('Dev_link');
                clearInterval(interval);
            }
        }, 500);
    }
}

function MonitorOrgEscalate() {
    var LogSourceDomain = $('#customfield_10223-val').text().trim().toLowerCase();
    let cachedLogsourcedomainOorg = GM_getValue('cachedLogsourcedomainOorg', null);
    let cachedMappingContent = GM_getValue('cachedMappingContent', null);

    function Verify_escalate(cachedLogsourcedomainOorg) {
        let get_pass = true;
        var org = document.getElementById('customfield_10002-multi-select');
        for (const c of cachedLogsourcedomainOorg) {
            if (c['logsourcedomain'].toLowerCase() == LogSourceDomain && org) {
                var items = org.querySelectorAll('.sd-participant-lozenge');
                items.forEach(function (item) {
                    console.log(
                        '找到的 title:',
                        item.getAttribute('title').toLocaleLowerCase(),
                        c['org'].toLowerCase()
                    );
                    if (c['org'].toLowerCase().includes(item.getAttribute('title').toLocaleLowerCase())) {
                        console.log(
                            '===命中了',
                            item.getAttribute('title').toLocaleLowerCase(),
                            c['org'].toLowerCase()
                        );
                    } else {
                        get_pass = false;
                    }
                });
            }
        }
        return get_pass;
    }
    let summary = $('#summary-val').text().trim().toLowerCase();
    let LogSource = $('#customfield_10204-val').text().trim().toLowerCase();

    function Verify_reportedDev(cachedMappingContent) {
        const dev_scope = JSON.parse(cachedMappingContent['dev_scope']);
        console.log('===', dev_scope);
        const report_dev = JSON.parse(cachedMappingContent['report_dev']);
        for (const r of report_dev) {
            if (!summary.includes('agent disconnected') && LogSource.includes(r.toLowerCase())) {
                $('#opsbar-opsbar-transitions').on('click', () => {
                    confirm(
                        `该工单logsource可能包含${cachedMappingContent['report_dev']},(除Agent Disconnected告警)先与INFRA/DEV团队确认,不得直接升级`
                    );
                });
                $('#edit-issue').on('click', () => {
                    let userConfirmed = confirm(
                        `该工单logsource可能包含${cachedMappingContent['report_dev']},(除Agent Disconnected告警)先与INFRA/DEV团队确认,不得直接升级`
                    );
                });
            }
        }
    }
    Verify_reportedDev(cachedMappingContent);

    const timer_update = setInterval(function () {
        var btn_update = document.getElementById('edit-issue-submit');
        if (btn_update && !btn_update.dataset.bound) {
            clearInterval(timer_update);
            btn_update.dataset.bound = 'true'; // 添加标记，避免重复绑定事件
            btn_update.addEventListener('click', function (event) {
                let get_pass = Verify_escalate(cachedLogsourcedomainOorg);
                console.log('===get_pass', get_pass);
                if (get_pass) {
                    console.log('===binggo');
                    // alert('ORG填写正确');
                    // event.preventDefault(); // 阻止默认行为
                } else {
                    alert('ORG填写错误， 若检查后确认无误，需暂时关闭BTAS，并反馈给Mike/Barry');
                    event.preventDefault(); // 阻止默认行为
                }
            });
        }
    }, 1000);
}

function WhiteFilehash(filehash) {
    if (filehash == undefined) {
        return 0;
    }
    const cachedWhitehashContent = GM_getValue('cachedWhitehashContent', null);
    for (const f of cachedWhitehashContent) {
        if (filehash.includes(f['hash'].toLowerCase())) {
            console.log('命中了', filehash);
            return true;
        }
    }
}

function TicketProcessingStandards(...kwargs) {
    const { LogSourceDomain, summary } = kwargs[0];
    function showPopup(msg) {
        $('.popup-bg').remove(); // 移除旧弹窗
        const popup = $(`
            <div class="popup-bg" style="
            position:fixed;inset:0;display:flex;align-items:center;justify-content:center;
            background:rgba(0,0,0,0.5);z-index:9999;">
            <div style="
                background:#fff;padding:40px 50px;border-radius:10px;
                text-align:center;font-size:20px;box-shadow:0 0 20px rgba(0,0,0,0.3);">
                <div>${msg}</div>
                <div style="margin-top:25px;">
                <button class="ok" style="font-size:18px;padding:8px 20px;margin:0 10px;">确定</button>
                <button class="cancel" style="font-size:18px;padding:8px 20px;margin:0 10px;">取消</button>
                </div>
            </div>
            </div>
        `);
        $('body').append(popup);
        popup.find('.ok, .cancel').on('click', () => popup.remove());
        popup.on('click', (e) => {
            if (e.target === popup[0]) popup.remove();
        });
    }
    let msg =
        '<b style="color:red;">WatchTowr Informational Severity Point Of Interest 告警处理(重点注意！！！)<br>1.需要对IP进行解析是否与(static.chowtaifook.com/dp.chowtaifooktmark.com)相关,,若相关则无需升级给客户,ref:DEV-14978 <br>2.需要访问里面的URL，如果网站的页面是DP或static/Matomo，请不要升级，直接关闭即可 ref:MSS-1933754<br>3.注意评论里的aireflow评论</b>';
    if (summary.includes('Point Of Interest') && LogSourceDomain.includes('ctfj')) {
        $('#edit-issue').on('click', () => {
            showPopup(msg);
        });
    }
}

const MONTH_MAP = {
    jan: 0,
    feb: 1,
    mar: 2,
    apr: 3,
    may: 4,
    jun: 5,
    jul: 6,
    aug: 7,
    sep: 8,
    oct: 9,
    nov: 10,
    dec: 11
};

function checkAlertAge(logText, baseTimeStr, windowHours = 20) {
    function parseBaseTime(str) {
        if (str == null) return null;
        const s = String(str).trim();

        // Format 1: 12/Apr/2026 11:42 PM (original)
        const re1 = /(\d{1,2})\/(\w{3})\/(\d{4})\s+(\d{1,2}):(\d{2})\s*(AM|PM)/i;
        const m1 = s.match(re1);
        if (m1) {
            const mon = MONTH_MAP[m1[2].toLowerCase()];
            if (mon === undefined) return null;
            let h = parseInt(m1[4]);
            const min = parseInt(m1[5]);
            if (m1[6].toUpperCase() === 'PM' && h !== 12) h += 12;
            if (m1[6].toUpperCase() === 'AM' && h === 12) h = 0;
            return Date.UTC(parseInt(m1[3]), mon, parseInt(m1[1]), h, min);
        }

        // Format 2: 05/Apr/26 7:34 AM (2-digit year)
        const re2 = /(\d{1,2})\/(\w{3})\/(\d{2})\s+(\d{1,2}):(\d{2})\s*(AM|PM)/i;
        const m2 = s.match(re2);
        if (m2) {
            const mon = MONTH_MAP[m2[2].toLowerCase()];
            if (mon === undefined) return null;
            let h = parseInt(m2[4]);
            const min = parseInt(m2[5]);
            const year = 2000 + parseInt(m2[3]);
            if (m2[6].toUpperCase() === 'PM' && h !== 12) h += 12;
            if (m2[6].toUpperCase() === 'AM' && h === 12) h = 0;
            return Date.UTC(year, mon, parseInt(m2[1]), h, min);
        }

        // Format 3: 3 days ago 7:55 AM
        const re3 = /(\d+)\s+days?\s+ago\s+(\d{1,2}):(\d{2})\s*(AM|PM)/i;
        const m3 = s.match(re3);
        if (m3) {
            const now = new Date();
            const base = new Date(
                Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - parseInt(m3[1]))
            );
            let h = parseInt(m3[2]);
            const min = parseInt(m3[3]);
            if (m3[4].toUpperCase() === 'PM' && h !== 12) h += 12;
            if (m3[4].toUpperCase() === 'AM' && h === 12) h = 0;
            return Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), h, min);
        }

        // Format 4: 9 minutes ago
        const re4 = /(\d+)\s+minutes?\s+ago/i;
        const m4 = s.match(re4);
        if (m4) {
            return Date.now() - parseInt(m4[1]) * 60 * 1000;
        }

        // Format 5: 10 hours ago
        const re5 = /(\d+)\s+hours?\s+ago/i;
        const m5 = s.match(re5);
        if (m5) {
            return Date.now() - parseInt(m5[1]) * 60 * 60 * 1000;
        }

        return null;
    }

    function parseAlertTime(log) {
        if (log == null) return null;
        const s = String(log).trim();
        const GMT8 = 8 * 3600 * 1000;

        // ── P1：指定 JSON 字段（ISO 8601 UTC）────────────────────────────
        const namedIso = s.match(
            /"?(?:created_at|systemTime|timestamp|eventTime|startTime|creationTime|Begin|CreationTime|updatedAt)"?\s*:\s*"?(\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?)?|\d+(?:\.\d+)?)"?/
        );
        if (namedIso) {
            let value = namedIso[1];
            let d = new Date(value);
            if (Number.isNaN(d.getTime()) && /^\d+(\.\d+)?$/.test(value)) {
                let timestamp = Number(value);
                if (!Number.isNaN(timestamp)) {
                    if (value.length <= 10) {
                        // 10 位及以下认为是秒级时间戳
                        timestamp = timestamp * 1000;
                    }
                    d = new Date(timestamp);
                }
            }
            if (!Number.isNaN(d.getTime())) {
                return d.getTime() + GMT8;
            }
        }

        // ── P2：event_timestamp 字段（13 位毫秒 UTC）─────────────────────
        const evtTs = s.match(/"detection_timestamp"\s*:\s*(\d{13})/);
        if (evtTs) return parseInt(evtTs[1]) + GMT8;
        // ── P2.5：具名纳秒时间戳字段（19 位，÷1000000 转毫秒）────────────
        // 放在 P3 CEF rt= 之前，避免被后续 pattern 误处理
        const namedNano = s.match(/"(?:EdgeStartTimestamp|eventtime|nanoTimestamp)"\s*:\s*(\d{19})/);
        if (namedNano) return Math.floor(parseInt(namedNano[1]) / 1000000) + GMT8;

        // ── 同时兼容 KV 格式：EdgeStartTimestamp= 1774164863661000000 ──────
        const kvNano = s.match(/\b(?:EdgeStartTimestamp|eventtime)=(\d{19})\b/);
        if (kvNano) return Math.floor(parseInt(kvNano[1]) / 1000000) + GMT8;

        // ── P3：CEF rt= 字段（13 位毫秒 UTC）────────────────────────────
        const cefRt = s.match(/\brt=(\d{13})\b/);
        if (cefRt) return parseInt(cefRt[1]) + GMT8;

        // ── P4：Sangfor KV 具名时间字段（10 位秒级 UTC）──────────────────
        // 优先匹配 updated_at / created_at / last_time / first_time 等明确时间 key
        const kvTime = s.match(
            /\b(?:updated_at|created_at|last_time|first_time|event_time|occur_time|start_time|end_time)=(\d{10})\b/
        );
        if (kvTime) return parseInt(kvTime[1]) * 1000 + GMT8;

        // ── P5：Fortinet date= + time= + tz= 组合 ────────────────────────
        const fnDate = s.match(/\bdate=(\d{4}-\d{2}-\d{2})\b/);
        const fnTime = s.match(/\btime=(\d{2}:\d{2}:\d{2})\b/);
        const fnTz = s.match(/\btz="([^"]+)"/);
        if (fnDate && fnTime) {
            const tz = fnTz ? fnTz[1].replace(/^GMT/, '') : '+00:00';
            const tzFmt = /^\d/.test(tz) ? `+${tz}` : tz;
            const tzColon = tzFmt.includes(':') ? tzFmt : `${tzFmt.slice(0, 3)}:${tzFmt.slice(3)}`;
            const d = new Date(`${fnDate[1]}T${fnTime[1]}${tzColon}`);
            if (!isNaN(d)) return d.getTime() + GMT8;
        }

        // ── P6：带时区的 ISO 8601（含毫秒、含时区偏移）───────────────────
        const isoTz = s.match(/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))/);
        if (isoTz) {
            const d = new Date(isoTz[1]);
            if (!isNaN(d)) return d.getTime() + GMT8;
        }

        // ── P7：Apache/Nginx 访问日志：[04/Apr/2026:03:38:42 +0000] ──────
        const apacheTime = s.match(/\[(\d{2})\/(\w{3})\/(\d{4}):(\d{2}):(\d{2}):(\d{2})\s*([+-]\d{4})\]/);
        if (apacheTime) {
            const mon = MONTH_MAP[apacheTime[2].toLowerCase()];
            if (mon !== undefined) {
                const tz = apacheTime[7];
                const tzColon = `${tz.slice(0, 3)}:${tz.slice(3)}`;
                const d = new Date(
                    `${apacheTime[3]}-${String(mon + 1).padStart(2, '0')}-${apacheTime[1]}T${apacheTime[4]}:${apacheTime[5]}:${apacheTime[6]}${tzColon}`
                );
                if (!isNaN(d)) return d.getTime() + GMT8;
            }
        }

        // ── P8：Palo Alto YYYY/MM/DD HH:MM:SS（视为 UTC+8 字面值）────────
        const paloDate = s.match(/(\d{4})\/(\d{2})\/(\d{2})\s+(\d{2}):(\d{2}):(\d{2})/);
        if (paloDate) {
            return Date.UTC(
                parseInt(paloDate[1]),
                parseInt(paloDate[2]) - 1,
                parseInt(paloDate[3]),
                parseInt(paloDate[4]),
                parseInt(paloDate[5]),
                parseInt(paloDate[6])
            );
        }

        // ── P9：纯数字时间戳（严格整行 10/13 位）────────────────────────
        if (/^\d{10}$/.test(s)) return parseInt(s) * 1000 + GMT8;
        if (/^\d{13}$/.test(s)) return parseInt(s) + GMT8;

        // ── P9.5：syslog 行首快速提前匹配（避免被 P10 数字误抢）──────────
        const syslogEarly = s.match(/^(\w{3})\s{1,2}(\d{1,2})\s+(\d{2}):(\d{2}):(\d{2})/);
        if (syslogEarly) {
            const mon = MONTH_MAP[syslogEarly[1].toLowerCase()];
            if (mon !== undefined) {
                const year = new Date().getUTCFullYear();
                const ts =
                    Date.UTC(
                        year,
                        mon,
                        parseInt(syslogEarly[2]),
                        parseInt(syslogEarly[3]),
                        parseInt(syslogEarly[4]),
                        parseInt(syslogEarly[5])
                    ) + GMT8;
                if (!isNaN(ts)) return ts;
            }
        }
        // ── P10：日志内嵌严格 10/13 位时间戳（排除 KV 字段数字、ID串）────
        const s_noKV = s
            .replace(/\b\w+=\d+\b/g, '') // 排除 key=数字
            .replace(/%\{[^}]+\}/g, '') // 排除 %{S-1-5-21-...} 形式 ID
            .replace(/\b\d+-\d+-\d+[-\d]*\b/g, '') // 排除 SID / 短横线分隔数字串
            .replace(/[A-Za-z][\w.\-]*\d[\w.\-]*/g, '') // ← 新增：排除含字母的路径段/文件名（如 RADStudio-13-1-37-0-59082-...）
            .replace(/\/\/[^\s]*/g, '') // ← 新增：排除路径内容（// 之后）
            .replace(/[A-Z]:[\\\/][^\s]*/g, ''); // ← 新增：排除 Windows 路径（D:\... 之后）
        const emb13 = s_noKV.match(/(?<!\d)(\d{13})(?!\d)/);
        if (emb13) return { ts: parseInt(emb13[1]) + GMT8, matched: emb13[1] };
        const emb10 = s_noKV.match(/(?<!\d)(\d{10})(?!\d)/);
        if (emb10) return { ts: parseInt(emb10[1]) * 1000 + GMT8, matched: emb10[1] };

        // ── P11：各类字符串时间格式 ──────────────────────────────────────
        const patterns = [
            // ISO 8601 无时区，补 Z 视为 UTC
            {
                re: /(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?)(?!Z|[+-]\d)/,
                fn: (m) => {
                    const d = new Date(m[1] + 'Z');
                    return isNaN(d) ? null : d.getTime() + GMT8;
                }
            },
            // YYYY Mon DD HH:MM:SS（无时区，视为 UTC）
            {
                re: /(\d{4})\s+(\w{3})\s+(\d{1,2})\s+(\d{2}):(\d{2}):(\d{2})/i,
                fn: (m) => {
                    const mon = MONTH_MAP[m[2].toLowerCase()];
                    if (mon === undefined) return null;
                    return (
                        Date.UTC(parseInt(m[1]), mon, parseInt(m[3]), parseInt(m[4]), parseInt(m[5]), parseInt(m[6])) +
                        GMT8
                    );
                }
            },
            // YYYY-MM-DD HH:MM:SS ±HHMM（无时区视为 UTC）
            {
                re: /(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})(?::(\d{2}))?\s*([+-]\d{4})?/,
                fn: (m) => {
                    const tz = m[7] ? `${m[7].slice(0, 3)}:${m[7].slice(3)}` : '+00:00';
                    const d = new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6] || '00'}${tz}`);
                    return isNaN(d) ? null : d.getTime() + GMT8;
                }
            },
            // RFC 2822: [Wed, ]01 Apr 2026 10:00:00 GMT
            {
                re: /(?:\w{3},\s+)?(\d{1,2})\s+(\w{3})\s+(\d{4})\s+(\d{2}):(\d{2}):(\d{2})\s*(GMT[+-]?\d*)?/i,
                fn: (m) => {
                    const mon = MONTH_MAP[m[2].toLowerCase()];
                    if (mon === undefined) return null;
                    const d = new Date(
                        `${m[3]}-${String(mon + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}T${m[4]}:${m[5]}:${m[6]} ${m[7] || 'GMT'}`
                    );
                    return isNaN(d) ? null : d.getTime() + GMT8;
                }
            },
            // MM/DD/YYYY HH:MM ±HHMM
            {
                re: /(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?\s*([+-]\d{4})?/,
                fn: (m) => {
                    const tz = m[7] ? `${m[7].slice(0, 3)}:${m[7].slice(3)}` : '+00:00';
                    const d = new Date(`${m[3]}-${m[1]}-${m[2]}T${m[4]}:${m[5]}:${m[6] || '00'}${tz}`);
                    return isNaN(d) ? null : d.getTime() + GMT8;
                }
            },
            // Mon DD YYYY HH:MM:SS GMT+0800
            {
                re: /(\w{3})\s+(\d{1,2})\s+(\d{4})\s+(\d{2}):(\d{2}):(\d{2})\s*(GMT[+-]\d{4})?/i,
                fn: (m) => {
                    const mon = MONTH_MAP[m[1].toLowerCase()];
                    if (mon === undefined) return null;
                    let tz = '+00:00';
                    if (m[7]) {
                        const r = m[7].replace('GMT', '');
                        if (r) tz = `${r.slice(0, 3)}:${r.slice(3)}`;
                    }
                    const d = new Date(
                        `${m[3]}-${String(mon + 1).padStart(2, '0')}-${String(m[2]).padStart(2, '0')}T${m[4]}:${m[5]}:${m[6]}${tz}`
                    );
                    return isNaN(d) ? null : d.getTime() + GMT8;
                }
            },
            // syslog 行首: Mar 11 21:44:03（无年份，取当前年，视为 UTC）
            {
                re: /^(\w{3})\s{1,2}(\d{1,2})\s+(\d{2}):(\d{2}):(\d{2})/,
                fn: (m) => {
                    const mon = MONTH_MAP[m[1].toLowerCase()];
                    if (mon === undefined) return null;
                    const year = new Date().getUTCFullYear();
                    return Date.UTC(year, mon, parseInt(m[2]), parseInt(m[3]), parseInt(m[4]), parseInt(m[5])) + GMT8;
                }
            }
        ];

        for (const { re, fn } of patterns) {
            const m = s.match(re);
            if (m) {
                const result = fn(m);
                if (result != null && !isNaN(result)) return result;
            }
        }
        return null;
    }
    // ── 主逻辑 ──────────────────────────────────────────────────────
    if (logText == null || baseTimeStr == null) {
        alert('⚠️ 告警日志时间解析失败，参数为空');
        return { isNew: false, logTime: null, diffHours: null, reason: '参数为空' };
    }
    const baseTs = parseBaseTime(baseTimeStr);
    const logTs = parseAlertTime(logText);
    if (logTs == null) {
        // alert('⚠️ 日志中未识别到有效时间信息');
        return { isNew: false, logTime: null, diffHours: null, reason: '日志中未识别到时间' };
    }

    const diffMs = baseTs - logTs;
    const diffHours = diffMs / 3600000;
    const isNew = Math.abs(diffHours) <= windowHours;

    if (!isNew) {
        alert(`⚠️ 该告警为旧告警，距基准时间已 ${Math.abs(diffHours).toFixed(1)}h，超出 ${windowHours}h 窗口`);
    }

    return {
        isNew,
        logTime: new Date(logTs),
        diffHours: parseFloat(diffHours.toFixed(2)),
        reason: isNew
            ? `距基准时间 ${Math.abs(diffHours).toFixed(1)}h，属于新告警`
            : `距基准时间 ${Math.abs(diffHours).toFixed(1)}h，超出 ${windowHours}h 窗口`
    };
}

function RealTimeMonitoring() {
    const url = 'https://172.18.4.200/api/7vVKD9hF/message/';
    const apiKey = 'Tnznjha3yhJgA7YG';
    const cachedKeywordsContent = GM_getValue('cachedKeywordsContent', null);
    if (cachedKeywordsContent == null) {
        fetchData(url, apiKey);
    }
    // Filter page: audio control registration and regular issues table update
    if (
        (window.location.href.includes('filter=15200') ||
            window.location.href.includes('filter=26405') ||
            window.location.href.includes('filter=54400') ||
            window.location.href.includes('filter=13300')) &&
        !window.location.href.includes('MSS')
    ) {
        console.log('#### Code includes filter run ####');
        const NotifyControls = createNotifyControls();
        if (
            window.location.href.includes('filter=15200') ||
            window.location.href.includes('filter=26405') ||
            window.location.href.includes('filter=54400')
        ) {
            setInterval(() => {
                notifyKey = [];
                $('.aui-button.aui-button-primary.search-button').click();
                setTimeout(() => {
                    checkupdate(NotifyControls);
                }, 10000);
            }, 180000);
        }
        if (window.location.href.includes('filter=13300') || window.location.href.includes('filter=15200')) {
            setInterval(() => {
                notifyKey = [];
                $('.aui-button.aui-button-primary.search-button').click();
                setTimeout(() => {
                    monitorList();
                }, 10000);
            }, 60000);
        }
    }
    if (window.location.href.includes('login.microsoftonline.com')) {
        setTimeout(() => {
            switch_user_microsoft();
        }, 2000);
    }
    if (window.location.href.includes('security.microsoft.com/homepage?&current=')) {
        setTimeout(() => {
            security_microsoft();
        }, 3000);
    }
    // Issue page: check Keywords and ATT&CK and Org
    setTimeout(() => {
        if ($('#issue-content').length && !$('.aui-banner-error').length) {
            console.log('#### Code Issue page: check Keywords ####');
            checkKeywords();
            checkATTCK();
        }
    }, 4500);
    var LogSourceDomain = $('#customfield_10223-val').text().trim();

    // Issue page: Alert Handler
    function Alert_Handler() {
        const summary = $('#summary-val').text().trim();
        let DecoderName = $('#customfield_10807-val').text().trim().toLowerCase();
        if (DecoderName == '') {
            DecoderName = $('#customfield_10906-val').text().trim().toLowerCase();
        }
        let rawLog = $('#field-customfield_10219 > div:first-child > div:nth-child(2)').text().trim().split('\n');
        if (rawLog == '') {
            rawLog = $('#field-customfield_10904 > div:first-child > div:nth-child(2)').text().trim().split('\n');
        }

        if ($('#issue-content').length && !$('#generateDescription').length) {
            console.log('#### Code Issue page: Alert Handler ####');
            const handlers = {
                'cortex-xdr-json': cortexAlertHandler,
                'mde-api-json': MDE365AlertHandler,
                'sangfor-ccom-json': CheckPointEmailHandler,
                'windows_eventchannel': WineventAlertHandler,
                'fortigate-firewall-v5': FortigateAlertHandler,
                'crowdstrike_cef': CSAlertHandler,
                'sophos': SophosAlertHandler,
                'sepm-security': SpemAlertHandler,
                'sepm-traffic': SpemAlertHandler,
                'aws-cloudtrail': AwsAlertHandler,
                'm365-defender-json': MDE365AlertHandler,
                'azureeventhub': AzureAlertHandler,
                'azuregraphapi-json': AzureGraphAlertHandler,
                'paloalto-firewall': paloaltoAlertHandler,
                'impervainc_cef': SangforAlertHandler,
                'pulse-secure': PulseAlertHandler,
                'aws-guardduty': AwsAlertHandler,
                'alicloud-json': AlicloudAlertHandler,
                'darktrace-json': DarktraceAlertHandler,
                'sangfor_cef': SangforAlertHandler,
                'cyberark_cef': SangforAlertHandler,
                'office-365': Risky_Countries_AlertHandler,
                // 'fireeye': FireeyeAlertHandler,
                'web-accesslog': WebAccesslogAlertHandler,
                'checkpoint_cef': SangforAlertHandler,
                'incapsula_cef': SangforAlertHandler,
                'fireeye-etp-json': FireeyeEtpAlertHandler,
                'sentinelone-json': SentinelOneAlertHandler,
                'sonicwall': FortigateAlertHandler,
                'trellix_cef': SangforAlertHandler,
                // 'sangfor': SangforAlertHandler,
                'checkpoint-harmony-email-saas': CheckPointEmailHandler,
                // 'nnt_cef': SangforAlertHandler,
                'netskope': NetsKopeAlertHandler,
                'trendmicro_cef': SangforAlertHandler,
                'forcepoint_cef': SangforAlertHandler,
                'google-api-json': GoogleAlertHandler,
                'watchtowr-json': GoogleAlertHandler,
                'kes': GemsAlertHandler,
                'zscaler-json': ZscalerAlertHandler,
                'cloudflare-json': GoogleAlertHandler,
                'bigdata-hdfs-cef': CheckPointEmailHandler,
                'bigdata-hive-cef': CheckPointEmailHandler,
                'arista_cef': SangforAlertHandler,
                'networkbox': SangforAlertHandler,
                'windows': NetsKopeAlertHandler,
                'prisma-runtime-security': GoogleAlertHandler,
                'playtechsecurityevents': GoogleAlertHandler,
                'mcafee_security_manager': NetsKopeAlertHandler,
                'workday': CheckPointEmailHandler,
                'checkpoint-infinity-portal-saas': CheckPointEmailHandler,
                'aws-f5-waf': AwsAlertHandler,
                'aws-waf': AwsAlertHandler,
                'playtechevents': GoogleAlertHandler,
                'cortex-xsiam-json': cortexAlertHandler,
                'symantec-endpoint-protection': SpemAlertHandler,
                'aws-keycloak': GoogleAlertHandler,
                'okta': GoogleAlertHandler,
                'hkgi_application_log': CheckPointEmailHandler,
                'f5-asm-cef': SangforAlertHandler
            };
            if (DecoderName.includes('m365-defender-json')) {
                let decoder_name = [];
                DecoderName.split(' ').forEach((element, index) => {
                    if (element != 'hide\n' && element != '' && element != 'show\n' && element != '\n') {
                        decoder_name.push(element);
                    }
                });
                if (decoder_name[0].includes('m365-defender-json\n')) {
                    DecoderName = 'm365-defender-json';
                }
            }
            if (DecoderName.includes('checkpoint-infinity-portal-saas')) {
                DecoderName = 'checkpoint-infinity-portal-saas';
            }
            const handler = handlers[DecoderName];
            if (handler) {
                handler({
                    LogSourceDomain: LogSourceDomain,
                    rawLog: rawLog,
                    summary: summary,
                    DecoderName: DecoderName
                });
            }
            const No_Decoder_handlers = {
                'o365 login from malware-ip': Risky_Countries_AlertHandler,
                'agent disconnected': Agent_Disconnect_AlertHandler,
                'suspicious geolocation ip login success': PulseAlertHandler,
                'multiple account being disabled or deleted in short period of time': MultipleAccountAlertHandler,
                // 'multiple sms request for same source ip': AwsAlertHandler,
                // 'azure same user login failed multiple times': Risky_Countries_AlertHandler,
                'no log received alert': NoLogAlertHandler,
                'outgoing ssh/rdp protocol used': FortigateAlertHandler,
                'gems2': GemsAlertHandler,
                // 'multiple server side error for same ip and url': AlicloudAlertHandler,
                'potential port scan (local to local)': FortigateAlertHandler,
                'users failed logon to the same host in 15 mins': WineventAlertHandler,
                'multiple authentication failures (windows)': WineventAlertHandler,
                'incoming admin protocol used': FortigateAlertHandler,
                'abnormally large outgoing accept traffic': FortigateAlertHandler,
                'windows multiple accounts lockout within a short period': WineventAlertHandler,
                'splunk alert:  sentinelone': SplunkAlertHandler,
                'sentinelone medium severity alert ': SplunkAlertHandler,
                'infrasys': GoogleAlertHandler,
                'possible password spraying attacks': WineventAlertHandler,
                'concurrent login attempt failure': WineventAlertHandler,
                'excessive web attack attempt with access denied': WebAttackAlertHandler
            };
            let No_Decoder_handler = null;
            Object.keys(No_Decoder_handlers).forEach((key) => {
                if (summary.toLowerCase().includes(key)) {
                    No_Decoder_handler = No_Decoder_handlers[key];
                }
            });
            if (No_Decoder_handler == null) {
                if (
                    summary.toLowerCase().includes('multiple authentication failures') &&
                    LogSourceDomain == cachedMappingContent['aaa']
                ) {
                    No_Decoder_handler = FortigateAlertHandler;
                }
            }
            if (No_Decoder_handler !== null) {
                No_Decoder_handler({ LogSourceDomain: LogSourceDomain, rawLog: rawLog, summary: summary });
            }
            const Description_handlers = {
                '{"integration": "aws"': AwsAlertHandler,
                '{"alicloud": {"__topic__":': AlicloudAlertHandler,
                '{"azure": {': Risky_Countries_AlertHandler
            };
            let Description_handler = null;
            Object.keys(Description_handlers).forEach((key) => {
                if (rawLog[0].toLowerCase().includes(key)) {
                    Description_handler = Description_handlers[key];
                }
            });
            if (Description_handler !== null) {
                Description_handler({ LogSourceDomain: LogSourceDomain, rawLog: rawLog, summary: summary });
            }
            console.log('===', rawLog);
            let LogSource = $('#customfield_10204-val').text().trim().toLowerCase();
            if (LogSource == 'office_365') {
                Risky_Countries_AlertHandler({ LogSourceDomain: LogSourceDomain, rawLog: rawLog, summary: summary });
            }
            if (LogSource.includes('aws-waf')) {
                AwsAlertHandler({ LogSourceDomain: LogSourceDomain, rawLog: rawLog, summary: summary });
            }
            if (LogSource.includes('alicloud-cn-waf')) {
                AlicloudAlertHandler({ LogSourceDomain: LogSourceDomain, rawLog: rawLog, summary: summary });
            }
            if (LogSourceDomain == '') {
                LogSourceDomain = $('#customfield_10846-val').text().trim();
            }
            const Log_Domain_handlers = {
                dst: DstAlertHandler
            };
            const Log_Domain_handler = Log_Domain_handlers[LogSourceDomain];
            if (Log_Domain_handler) {
                Log_Domain_handler({ LogSourceDomain: LogSourceDomain, rawLog: rawLog, summary: summary });
            }

            TicketProcessingStandards({ LogSourceDomain: LogSourceDomain, rawLog: rawLog, summary: summary });
            if (window.location.href.includes('MSS') || window.location.href.includes('OPS')) {
                addButton('towhitelist', 'WhiteList', ToWhitelist);
            }
        }
        let CheckOldLog_ = localStorage.getItem('CheckOldLog');
        if (CheckOldLog_ != 0) {
            let createtime_ticket = $('#created-val').text().trim();
            let result = checkAlertAge(rawLog, createtime_ticket);
            console.log('===', result);
        }
    }
    const interval = setInterval(() => {
        const element = document.querySelector('#towhitelist');
        if (!element && window.location.href.includes('browse/MSS-')) {
            Alert_Handler();
            // clearInterval(interval);
        }
    }, 1500); // 每1500毫秒检查一次

    // Issue page: Edit Notify
    setTimeout(() => {
        let LogSourceDomain,
            Source,
            Labels,
            LogSource,
            DecoderName,
            TicketAutoEscalate,
            Status,
            RawLog,
            AgentName,
            Description,
            SourceIP,
            LogSourceLocation;

        let cachedEntry = GM_getValue('cachedEntry', null);
        Description = $('#description-val').text().trim();
        if (window.location.host === cachedEntry['hk'].split('//')[1]) {
            // for HK
            LogSourceDomain = $('#customfield_10223-val').text().trim();
            Source = $('#customfield_10113-val').text().trim();
            Labels = $('.labels-wrap .labels li a span').text();
            LogSource = $('#customfield_10204-val').text().trim();
            DecoderName = $('#customfield_10807-val').text().trim().toLowerCase();
            TicketAutoEscalate = $('#customfield_12202-val').text().trim();
            Status = $('#status-val > span').text().trim();
            RawLog =
                $('#field-customfield_10219 > div:first-child > div:nth-child(2)').text().trim() ||
                $('#customfield_10219-val').text().trim() ||
                $('#field-customfield_10232 > div.twixi-wrap.verbose > div > div > div > pre').text();
            AgentName = $('#customfield_10805-val').text().trim();
        } else if (window.location.host === cachedEntry['macao'].split('//')[1]) {
            // for MO
            LogSourceDomain = $('#customfield_10846-val').text().trim();
            Source = $('#customfield_10872-val').text().trim();
            Labels = $('#labels-212244-value').text().trim();
            LogSource = $('#customfield_10854-val').text().trim();
            DecoderName = $('#customfield_10906-val').text().trim();
            TicketAutoEscalate = $('#customfield_10893-val').text().trim();
            Status = $('#status-value > span').text().trim();
            RawLog = $('#field-customfield_10904 > div.twixi-wrap.verbose > div').text().trim();
            AgentName = $('#customfield_10802-val').text().trim();
            SourceIP = $('#customfield_10859-val').text().trim();
        }
        LogSourceLocation = $('#customfield_10806-val').text().trim();

        const pageData = {
            LogSourceDomain,
            Source,
            Labels,
            LogSource,
            DecoderName,
            TicketAutoEscalate,
            Status,
            RawLog,
            Summary: summary,
            AgentName,
            Description,
            SourceIP,
            LogSourceLocation
        };

        // If it pops up once, it will not be reminded again
        if (
            ($('#issue-content').length &&
                !$('#generateTicketNotify').length &&
                window.location.href.includes('MSS')) ||
            window.location.href.includes('OPS')
        ) {
            ticketNotify(pageData);
        }
    }, 2000);
    addCss();
    let DecoderName = $('#customfield_10807-val').text().trim().toLowerCase();
    if (DecoderName == '') {
        DecoderName = $('#customfield_10906-val').text().trim().toLowerCase();
    }
    // Issue page: Norm Alert
    setTimeout(() => {
        const cachedMappingContent = GM_getValue('cachedMappingContent', null);
        if (LogSourceDomain.includes(cachedMappingContent['lla'])) {
            LLA_CS_AlertHandler(DecoderName, cachedMappingContent['lla']);
        }

        if (LogSourceDomain.includes(cachedMappingContent['mmb'])) {
            MMB_AlertHandler();
        }
    }, 3500);

    // Issue page: Quick Reply
    setInterval(() => {
        if (document.querySelector('#reply') == null) {
            QuickReply();
        }
    }, 3000);
}

(function () {
    ('use strict');
    RealTimeMonitoring();
    AJS.whenIType('xv').execute(function () {
        document.getElementById('opsbar-transitions_more').click();
        const interval1 = setInterval(() => {
            const element = document.querySelector('#action_id_761');
            if (element) {
                document.getElementById('action_id_761').click();
                clearInterval(interval1);
            }
        }, 100); // 每100毫秒检查一次
        const interval2 = setInterval(() => {
            const element = document.querySelector('#assign-to-me-trigger');
            if (element) {
                document.getElementById('assign-to-me-trigger').click();
                document.querySelector('li.js-sd-internal-comment').click();
                clearInterval(interval2);
            }
        }, 100); // 每100毫秒检查一次
    });
    AJS.whenIType('xx').execute(function () {
        document.getElementById('edit-issue').click();
        const interval = setInterval(() => {
            const tabsMenu = document.querySelector('#horizontal');
            const elements = tabsMenu.querySelectorAll('*');
            const elementsArray = Array.from(elements);
            const reviewElement = elementsArray.find((element) => element.outerText.trim() === 'Review');
            if (reviewElement) {
                const menuItem = reviewElement.querySelector('.menu-item a');
                const idValue = menuItem.id;
                const element = document.querySelector('#' + idValue);
                if (element) {
                    document.getElementById(idValue).click();
                    $('#customfield_17201').val(formatCurrentDateTime());
                    const metaElement = document
                        .querySelector('meta[name="ajs-remote-user-fullname"]')
                        .getAttribute('content');
                    $('#customfield_17203-field').val(metaElement);
                    document.getElementById('customfield_17203-field').click();
                    clearInterval(interval);
                }
            }
        }, 500);
        const intervals = setInterval(() => {
            const element1 = document.querySelector('#showing-1-of-1-matching-users');
            console.log(element1);
            if (element1) {
                document.querySelector('#showing-1-of-1-matching-users li').click();
                clearInterval(intervals);
            }
        }, 500);
    });

    RealMonitorMe();
    registerSearchMenu();
    registerExceptionMenu();
    registerCustomQuickReplyMenu();
    MonitorDev();
    MonitorOrgEscalate();
})();
