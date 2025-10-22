// ページの読み込みが完了したら実行
document.addEventListener('DOMContentLoaded', () => {

    // HTML要素を取得
    const labelsInput = document.getElementById('chart-labels');
    const scoresInput = document.getElementById('chart-scores');
    const maxScoreInput = document.getElementById('max-score');
    const createBtn = document.getElementById('create-chart-btn');
    const ctx = document.getElementById('radar-chart').getContext('2d');

    let myRadarChart; // チャートのインスタンスを保持する変数

    // 「チャートを作成・更新」ボタンが押されたときの処理
    createBtn.addEventListener('click', updateChart);

    // ページ読み込み時に、サンプルの値で初回描画
    updateChart();

    /**
     * 入力値を取得し、チャートを（再）描画する関数
     */
    function updateChart() {
        // 1. 入力値を取得し、カンマで区切って配列にする
        // .map(s => s.trim()) で、各要素の前後の空白を削除
        const labels = labelsInput.value.split(',').map(s => s.trim());
        
        // .map(Number) で、各要素を文字列から数値に変換
        const scores = scoresInput.value.split(',').map(Number);
        
        // 最大値を取得
        const maxScore = Number(maxScoreInput.value);

        // 2. 項目数と点数の数が合っているか簡単なチェック
        if (labels.length === 0 || scores.length === 0) {
            alert('項目名と点数を入力してください。');
            return;
        }
        if (labels.length !== scores.length) {
            alert('項目名と点数の数が一致しません。');
            return;
        }
        
        // 3. 既にチャートが存在する場合は、一度破棄する (再描画のため)
        if (myRadarChart) {
            myRadarChart.destroy();
        }

        // 4. Chart.js を使って新しいチャートを作成
        myRadarChart = new Chart(ctx, {
            type: 'radar', // グラフの種類
            data: {
                labels: labels, // 項目名
                datasets: [{
                    label: 'スコア',
                    data: scores, // 点数
                    backgroundColor: 'rgba(54, 162, 235, 0.2)', // 塗りつぶしの色
                    borderColor: 'rgb(54, 162, 235)',         // 線の色
                    borderWidth: 2,
                    pointBackgroundColor: 'rgb(54, 162, 235)'  // 点の色
                }]
            },
            options: {
                // アスペクト比を維持しない (コンテナの幅に合わせる)
                maintainAspectRatio: true,
                scales: {
                    // 'r' は radial (放射状) スケール (目盛り) の設定
                    r: {
                        // 最小値
                        min: 0,
                        // 最大値 (入力値から取得)
                        max: maxScore, 
                        // 0から始まる
                        beginAtZero: true,
                        // 目盛りの設定
                        ticks: {
                            // 目盛りを 1 刻みにする
                            stepSize: 1,
                            // 目盛りの背景を透明にする
                            backdropColor: 'rgba(0, 0, 0, 0)',
                        },
                        // 軸の線の設定
                        grid: {
                            color: '#ddd' // 蜘蛛の巣状の線の色
                        },
                        // 項目ラベル (国語, 数学...) の設定
                        pointLabels: {
                            font: {
                                size: 14 // ラベルのフォントサイズ
                            },
                            color: '#333' // ラベルの色
                        },
                        // 角度線の設定 (中心から項目に向かう線)
                        angleLines: {
                            color: '#ddd' // 線の色
                        }
                    }
                },
                // 凡例 ( 'スコア' というテキスト)
                plugins: {
                    legend: {
                        position: 'top', // 上部に表示
                    }
                }
            }
        });
    }
});