        function showContinueSurprise() {
            // 创建全屏模态框
            const modal = document.createElement('div');
            modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.95); display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 9999; cursor: pointer;';
            
            // 获取所有惊喜文字
            const allTexts = surprises.map(s => s.text).join('        ');
            
            // 显示滚动文字
            const marqueeContainer = document.createElement('div');
            marqueeContainer.style.cssText = 'width: 100%; max-width: 800px; text-align: center; overflow: hidden;';
            
            const marqueeText = document.createElement('div');
            marqueeText.textContent = allTexts + '        ' + allTexts + '        ' + allTexts;
            marqueeText.style.cssText = 'font-size: 48px; font-weight: 700; color: #ff6b6b; white-space: nowrap; animation: scroll-slow 6s linear infinite; display: inline-block; padding: 0 100%;';
            
            // 添加关闭按钮
            const closeBtn = document.createElement('button');
            closeBtn.textContent = '关闭 ✖';
            closeBtn.style.cssText = 'margin-top: 80px; padding: 15px 40px; background: linear-gradient(135deg, #ff6b6b, #ff9ff3); color: white; border: none; border-radius: 30px; font-size: 18px; font-weight: 700; cursor: pointer; box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3); animation: popIn 0.5s ease-out 0.3s backwards;';
            
            // 添加动画
            const style = document.createElement('style');
            style.textContent = '@keyframes scroll-slow { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } } @keyframes popIn { 0% { transform: scale(0.5); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }';
            document.head.appendChild(style);
            
            marqueeContainer.appendChild(marqueeText);
            modal.appendChild(marqueeContainer);
            modal.appendChild(closeBtn);
            document.body.appendChild(modal);
            
            modal.addEventListener('click', () => {
                modal.style.animation = 'popIn 0.3s ease-out reverse';
                setTimeout(() => {
                    document.body.removeChild(modal);
                    document.head.removeChild(style);
                }, 300);
            });
        }
