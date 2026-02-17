/**
 * JSON抽出・整形機能
 * 実行ボタンがクリックされた時の処理
 */
document.getElementById('executeButton').addEventListener('click', () => {
    const inputString = document.getElementById('jsonInput').value;
    const outputElement = document.getElementById('jsonOutput');

    // inputStringを確認し、最初に現れる「{」から最後の「}」までを抽出
    // この処理により、ログファイルやテキスト内に埋め込まれたJSONを取得できる
    const startIndex = inputString.indexOf('{');
    const endIndex = inputString.lastIndexOf('}');
    let extractedJsonString = '';
    
    // 有効な{}の組み合わせが見つかった場合のみ抽出
    if (startIndex !== -1 && endIndex !== -1 && startIndex < endIndex) {
        extractedJsonString = inputString.substring(startIndex, endIndex + 1);
    }

    try {
        // JSONとして解析し、2スペースインデントで整形
        const parsed = JSON.parse(extractedJsonString);
        const formatted = JSON.stringify(parsed, null, 2);
        outputElement.value = formatted;
    } catch (error) {
        // JSON解析に失敗した場合はエラーメッセージを表示
        outputElement.value = `エラー: ${error.message}`;
    }
});

/**
 * JSONソート＆整形機能
 */
document.getElementById('sortButton').addEventListener('click', () => {
    const inputString = document.getElementById('jsonInput').value;
    const outputElement = document.getElementById('jsonOutput');

    try {
        const parsed = JSON.parse(inputString);
        const sorted = sortJson(parsed);
        const formatted = JSON.stringify(sorted, null, 2);
        outputElement.value = formatted;
    } catch (error) {
        outputElement.value = `エラー: ${error.message}`;
    }
});

// 再帰的にJSONオブジェクトのキーをソートする関数
function sortJson(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(sortJson);
    }

    const sortedKeys = Object.keys(obj).sort();
    const newObj = {};
    for (const key of sortedKeys) {
        newObj[key] = sortJson(obj[key]);
    }
    return newObj;
}


/**
 * JSON圧縮機能
 * 1行に圧縮ボタンがクリックされた時の処理
 */
document.getElementById('compressButton').addEventListener('click', () => {
    const inputString = document.getElementById('jsonInput').value;
    const outputElement = document.getElementById('jsonOutput');

    try {
        // 入力欄のJSONを解析し、インデントや改行を除去して1行に圧縮
        const parsed = JSON.parse(inputString);
        const compressed = JSON.stringify(parsed);
        outputElement.value = compressed;
    } catch (error) {
        // JSON解析に失敗した場合はエラーメッセージを表示
        outputElement.value = `エラー: ${error.message}`;
    }
});

/**
 * クリップボードにコピー機能
 * コピーボタンがクリックされた時の処理
 */
document.getElementById('copyButton').addEventListener('click', () => {
    const outputText = document.getElementById('jsonOutput').value;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(outputText).then(() => {
            // コピー成功時の処理は不要なため空にする
        }).catch(err => {
            alert('コピーに失敗しました。');
        });
    }
});

/**
 * JSONエスケープ機能
 * エスケープボタンがクリックされた時の処理
 */
document.getElementById('escapeButton').addEventListener('click', () => {
    const inputElement = document.getElementById('jsonInput');
    const outputElement = document.getElementById('jsonOutput');
    const jsonString = inputElement.value;

    if (!jsonString.trim()) {
        alert('エスケープするデータがありません。');
        return;
    }

    let stringToEscape = jsonString;

    try {
        // 入力が有効なJSONか試す
        const parsedJson = JSON.parse(jsonString);
        // 成功した場合、整形されている可能性を考慮し、一度圧縮する
        stringToEscape = JSON.stringify(parsedJson);
    } catch (error) {
        // JSONとしてパースできなければ、元の文字列をそのままエスケープ対象とする
    }

    // 対象の文字列をエスケープする
    const finalEscapedString = JSON.stringify(stringToEscape);
    outputElement.value = finalEscapedString;
});

/**
 * JSONエスケープ解除機能
 * エスケープ解除ボタンがクリックされた時の処理
 */
document.getElementById('unescapeButton').addEventListener('click', () => {
    const inputElement = document.getElementById('jsonInput');
    const outputElement = document.getElementById('jsonOutput');
    const escapedString = inputElement.value;

    if (!escapedString.trim()) {
        alert('エスケープ解除するデータがありません。');
        return;
    }

    try {
        // エスケープされたJSON文字列をパースして元の文字列に戻す
        const unescapedString = JSON.parse(escapedString);
        outputElement.value = unescapedString;
    } catch (error) {
        outputElement.value = `エスケープ解除エラー: ${error.message}`;
    }
});

/**
 * JSONエスケープ解除（再帰的）機能
 * ボタンがクリックされた時の処理
 */
document.getElementById('recursiveUnescapeButton').addEventListener('click', () => {
    const inputElement = document.getElementById('jsonInput');
    const outputElement = document.getElementById('jsonOutput');
    let text = inputElement.value;

    if (!text.trim()) {
        alert('エスケープ解除するデータがありません。');
        return;
    }

    let previousText = '';
    let iteration = 0;
    const maxIterations = 100; // 安全装置

    while (text !== previousText && iteration < maxIterations) {
        previousText = text;
        try {
            let parsed = JSON.parse(text);
            if (typeof parsed === 'string') {
                text = parsed;
            } else {
                // 文字列でなくなったら、それが最終的なオブジェクト
                text = JSON.stringify(parsed, null, 2);
                break;
            }
        } catch (e) {
            // パースに失敗したら、それが最終的な文字列
            break;
        }
        iteration++;
    }

    outputElement.value = text;
});

/**
 * 出力欄を入力欄に転記機能
 * ボタンがクリックされた時の処理
 */
document.getElementById('transferButton').addEventListener('click', () => {
    const outputElement = document.getElementById('jsonOutput');
    const inputElement = document.getElementById('jsonInput');
    
    const outputText = outputElement.value;
    
    if (outputText.trim()) {
        inputElement.value = outputText;
        outputElement.value = '';
    }
});

/**
 * JSONファイル保存機能
 * 保存ボタンがクリックされた時の処理
 */
document.getElementById('saveButton').addEventListener('click', () => {
    const jsonContent = document.getElementById('jsonOutput').value;
    const filename = document.getElementById('filename').value || 'data.json';
    
    if (!jsonContent.trim()) {
        alert('保存するJSONデータがありません。');
        return;
    }

    try {
        JSON.parse(jsonContent);
    } catch (error) {
        // エスケープされた文字列はパースできないので、このチェックは緩めるか、別の方法を考える必要がある
        // ここでは一旦、エスケープされた文字列も保存できるようにチェックをコメントアウト
        // JSON.parse(jsonContent);
    }

    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.endsWith('.json') ? filename : filename + '.json';
    document.body.appendChild(a);
    a.click();
    
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});
