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
 * JSON圧縮機能
 * 1行に圧縮ボタンがクリックされた時の処理
 */
document.getElementById('compressButton').addEventListener('click', () => {
    const inputString = document.getElementById('jsonOutput').value;
    const outputElement = document.getElementById('jsonOutput');

    try {
        // 出力欄のJSONを解析し、インデントや改行を除去して1行に圧縮
        const parsed = JSON.parse(inputString);
        const compressed = JSON.stringify(parsed);
        outputElement.value = compressed;
    } catch (error) {
        // JSON解析に失敗した場合はエラーメッセージを表示
        outputElement.value = `エラー: ${error.message}`;
    }
});

/**
 * JSON文字列化機能
 * JSON文字列化ボタンがクリックされた時の処理
 */
document.getElementById('stringifyButton').addEventListener('click', () => {
    const inputString = document.getElementById('jsonInput').value;
    const outputElement = document.getElementById('jsonOutput');

    try {
        // 出力欄のJSONを文字列化
        const parsed = JSON.stringify(inputString);
        outputElement.value = parsed;
    } catch (error) {
        // JSON解析に失敗した場合はエラーメッセージを表示
        outputElement.value = `エラー: ${error.message}`;
    }
});

/**
 * JSON解析機能
 * JSON解析ボタンがクリックされた時の処理
 */
document.getElementById('parseButton').addEventListener('click', () => {
    const inputString = document.getElementById('jsonInput').value;
    const outputElement = document.getElementById('jsonOutput');

    try {
        // 入力欄の文字列をJSONとして解析し、2スペースインデントで整形
        const parsed = JSON.parse(inputString);
        const formatted = JSON.stringify(parsed, null, 2);
        outputElement.value = formatted;
    } catch (error) {
        // JSON解析に失敗した場合はエラーメッセージを表示
        outputElement.value = `エラー: ${error.message}`;
    }
});


/**
 * JSONファイル保存機能
 * 保存ボタンがクリックされた時の処理
 */
document.getElementById('saveButton').addEventListener('click', () => {
    const jsonContent = document.getElementById('jsonOutput').value;
    const filename = document.getElementById('filename').value || 'data.json';
    
    // 保存対象のJSONデータが存在するかチェック
    if (!jsonContent.trim()) {
        alert('保存するJSONデータがありません。まず実行ボタンでJSONを整形してください。');
        return;
    }

    // JSONデータが有効かどうかを検証
    try {
        JSON.parse(jsonContent);
    } catch (error) {
        alert('有効なJSONデータではありません。まず実行ボタンでJSONを整形してください。');
        return;
    }

    // Blobオブジェクトを作成してJSONデータをファイルとして準備
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // 一時的なダウンロードリンクを作成してクリック実行
    const a = document.createElement('a');
    a.href = url;
    // ファイル名に.json拡張子が含まれていない場合は自動追加
    a.download = filename.endsWith('.json') ? filename : filename + '.json';
    document.body.appendChild(a);
    a.click();
    
    // 一時要素とオブジェクトURLをクリーンアップ
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});
