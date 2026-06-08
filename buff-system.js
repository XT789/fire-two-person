        function activateFrenzyMode() {
            if (gameState.frenzyModeActive) return;

            gameState.frenzyModeActive = true;

            // 显示狂暴模式消息
            showMessage('狂暴模式已开启！！！', '#ff0000', 3000);

            // 更新视觉效果
            energyRecoveryCard.classList.add('frenzy-mode');
            gameAreaWrapper.classList.add('frenzy-active');
            frenzyOverlay.classList.add('active');
        }

        // 显示觉醒buff选择界面
        function showAwakeningBuffModal() {
            // 记录暂停开始时间，用于后续恢复游戏时调整
            gameState.gamePauseStartTime = Date.now();
            
            // 重置选择状态
            awakeningBuffState.player1Selected = null;
            awakeningBuffState.player2Selected = null;

            // 生成觉醒buff选项
            const player1Container = document.getElementById('player1AwakeningOptions');
            const player2Container = document.getElementById('player2AwakeningOptions');

            player1Container.innerHTML = '';
            player2Container.innerHTML = '';

            // 根据玩家当前的角色显示对应的觉醒buff选项
            // 机关枪手的三个觉醒buff
            const player1Buff = gameState.player1.buff;
            const player2Buff = gameState.player2.buff;

            // 玩家一的觉醒buff选项
            let player1AvailableBuffs = [];
            if (player1Buff === 'machinegun') {
                // 机关枪手的三个觉醒buff
                player1AvailableBuffs = ['machinegun_infiniteFire', 'machinegun_burstRapid', 'machinegun_rocketGunner'];
            } else if (player1Buff === 'immortal') {
                // 不死战士的三个觉醒buff
                player1AvailableBuffs = ['immortal_guaranteedSurvival', 'immortal_moreHealth', 'immortal_turnDefenseToAttack'];
            } else if (player1Buff === 'assassin') {
                // 暗影杀手的三个觉醒buff
                player1AvailableBuffs = ['assassin_phantom', 'assassin_superLongSword', 'assassin_spinningTop'];
            } else if (player1Buff === 'ghostknight') {
                // 魅影骑士的三个觉醒buff
                player1AvailableBuffs = ['ghostknight_fireEnvoy', 'ghostknight_iceGod', 'ghostknight_flyingDragon'];
            } else if (player1Buff === 'sniper') {
                // 裂空神射手的三个觉醒buff
                player1AvailableBuffs = ['sniper_volley', 'sniper_healingArrow', 'sniper_superCrossbow'];
            } else if (player1Buff === 'starbreaker') {
                // 六芒星裁者的三个觉醒buff
                player1AvailableBuffs = ['starbreaker_amitabha', 'starbreaker_starMessenger', 'starbreaker_planetarySpaceship'];
            } else if (player1Buff === 'boomerangthrower') {
                // 回旋镖投手的三个觉醒buff
                player1AvailableBuffs = ['boomerangthrower_moreIsBetter', 'boomerangthrower_fasterIsBetter', 'boomerangthrower_superBoomerang'];
            } else if (player1Buff === 'goldshield') {
                // 金盾战神的三个觉醒buff
                player1AvailableBuffs = ['goldshield_reflectReflect', 'goldshield_wisdomSelfPreservation', 'goldshield_flyingShieldWarrior'];
            } else if (player1Buff === 'bomber') {
                // 炸弹兵的三个觉醒buff
                player1AvailableBuffs = ['bomber_chainBomb', 'bomber_timedBlast', 'bomber_selfDestruct'];
            } else if (player1Buff === 'ironfist') {
                // 铁拳宗师的三个觉醒buff
                player1AvailableBuffs = ['ironfist_berserkerFist', 'ironfist_steelBody', 'ironfist_marsFist'];
            } else {
                // 其他角色使用占位buff
                player1AvailableBuffs = ['buff1', 'buff2', 'buff3'];
            }

            // 玩家二的觉醒buff选项
            let player2AvailableBuffs = [];
            if (player2Buff === 'machinegun') {
                // 机关枪手的三个觉醒buff
                player2AvailableBuffs = ['machinegun_infiniteFire', 'machinegun_burstRapid', 'machinegun_rocketGunner'];
            } else if (player2Buff === 'immortal') {
                // 不死战士的三个觉醒buff
                player2AvailableBuffs = ['immortal_guaranteedSurvival', 'immortal_moreHealth', 'immortal_turnDefenseToAttack'];
            } else if (player2Buff === 'assassin') {
                // 暗影杀手的三个觉醒buff
                player2AvailableBuffs = ['assassin_phantom', 'assassin_superLongSword', 'assassin_spinningTop'];
            } else if (player2Buff === 'ghostknight') {
                // 魅影骑士的三个觉醒buff
                player2AvailableBuffs = ['ghostknight_fireEnvoy', 'ghostknight_iceGod', 'ghostknight_flyingDragon'];
            } else if (player2Buff === 'sniper') {
                // 裂空神射手的三个觉醒buff
                player2AvailableBuffs = ['sniper_volley', 'sniper_healingArrow', 'sniper_superCrossbow'];
            } else if (player2Buff === 'starbreaker') {
                // 六芒星裁者的三个觉醒buff
                player2AvailableBuffs = ['starbreaker_amitabha', 'starbreaker_starMessenger', 'starbreaker_planetarySpaceship'];
            } else if (player2Buff === 'boomerangthrower') {
                // 回旋镖投手的三个觉醒buff
                player2AvailableBuffs = ['boomerangthrower_moreIsBetter', 'boomerangthrower_fasterIsBetter', 'boomerangthrower_superBoomerang'];
            } else if (player2Buff === 'goldshield') {
                // 金盾战神的三个觉醒buff
                player2AvailableBuffs = ['goldshield_reflectReflect', 'goldshield_wisdomSelfPreservation', 'goldshield_flyingShieldWarrior'];
            } else if (player2Buff === 'bomber') {
                // 炸弹兵的三个觉醒buff
                player2AvailableBuffs = ['bomber_chainBomb', 'bomber_timedBlast', 'bomber_selfDestruct'];
            } else if (player2Buff === 'ironfist') {
                // 铁拳宗师的三个觉醒buff
                player2AvailableBuffs = ['ironfist_berserkerFist', 'ironfist_steelBody', 'ironfist_marsFist'];
            } else {
                // 其他角色使用占位buff
                player2AvailableBuffs = ['buff1', 'buff2', 'buff3'];
            }

            // 生成玩家一的觉醒buff选项
            player1AvailableBuffs.forEach(buffKey => {
                const buff = AWAKENING_BUFFS[buffKey];

                // 玩家一选项
                const player1Option = document.createElement('div');
                player1Option.className = 'awakening-buff-option';
                player1Option.dataset.buff = buffKey;
                player1Option.dataset.player = 1;
                player1Option.innerHTML = `
                    <h4>${buff.name}</h4>
                    <p>${buff.description}</p>
                `;
                player1Option.addEventListener('click', function() {
                    selectAwakeningBuff(1, buffKey);
                });
                player1Container.appendChild(player1Option);
            });

            // 生成玩家二的觉醒buff选项
            player2AvailableBuffs.forEach(buffKey => {
                const buff = AWAKENING_BUFFS[buffKey];

                // 玩家二选项
                const player2Option = document.createElement('div');
                player2Option.className = 'awakening-buff-option';
                player2Option.dataset.buff = buffKey;
                player2Option.dataset.player = 2;
                player2Option.innerHTML = `
                    <h4>${buff.name}</h4>
                    <p>${buff.description}</p>
                `;
                player2Option.addEventListener('click', function() {
                    selectAwakeningBuff(2, buffKey);
                });
                player2Container.appendChild(player2Option);
            });

            // 显示界面
            document.getElementById('awakeningBuffModal').classList.add('show');

            // 隐藏确认按钮
            document.getElementById('awakeningBuffConfirmBtn').classList.remove('ready');
        }

        // 选择觉醒buff
        function selectAwakeningBuff(player, buffKey) {
            const container = document.getElementById(player === 1 ? 'player1AwakeningOptions' : 'player2AwakeningOptions');
            const options = container.querySelectorAll('.awakening-buff-option');

            options.forEach(option => option.classList.remove('selected'));
            container.querySelector(`[data-buff="${buffKey}"]`).classList.add('selected');

            if (player === 1) {
                awakeningBuffState.player1Selected = buffKey;
            } else {
                awakeningBuffState.player2Selected = buffKey;
            }

            // 检查是否双方都选择了
            if (awakeningBuffState.player1Selected && awakeningBuffState.player2Selected) {
                document.getElementById('awakeningBuffConfirmBtn').classList.add('ready');
            }
        }

        // 确认觉醒buff选择
        document.getElementById('awakeningBuffConfirmBtn').addEventListener('click', function() {
            if (!awakeningBuffState.player1Selected || !awakeningBuffState.player2Selected) {
                return;
            }

            // 应用觉醒buff效果
            const player1Buff = AWAKENING_BUFFS[awakeningBuffState.player1Selected];
            const player2Buff = AWAKENING_BUFFS[awakeningBuffState.player2Selected];

            // 设置玩家一觉醒buff
            gameState.player1.awakeningBuff = awakeningBuffState.player1Selected;
            gameState.player1.awakeningBuffName = player1Buff.name;
            if (player1Buff.apply) {
                player1Buff.apply(gameState.player1);
            }

            // 设置玩家二觉醒buff
            gameState.player2.awakeningBuff = awakeningBuffState.player2Selected;
            gameState.player2.awakeningBuffName = player2Buff.name;
            if (player2Buff.apply) {
                player2Buff.apply(gameState.player2);
            }

            // 显示消息
            showMessage(`玩家一觉醒：${player1Buff.name}！`, '#ff9500', 2000);
            showMessage(`玩家二觉醒：${player2Buff.name}！`, '#ff9500', 2000);

            // 隐藏界面
            document.getElementById('awakeningBuffModal').classList.remove('show');

            // 调整游戏开始时间，抵消选择觉醒buff期间的暂停时间
            // 这样游戏会从120秒继续计时，而不是跳过这段时间
            if (gameState.gamePauseStartTime) {
                const pauseDuration = Date.now() - gameState.gamePauseStartTime;
                gameState.gameStartTime += pauseDuration;
                gameState.gamePauseStartTime = null;
            }

            // 恢复游戏
            gameState.gameActive = true;
            // 重新启动游戏循环
            requestAnimationFrame(gameLoop);
        });

        // 时间结束游戏
        function endGameByTimeOut() {
            if (!gameState.gameActive) return;
            
            gameState.gameActive = false;
            gameState.gameEnded = true;
            
            // 判断胜负
            let winnerMessage = '';
            let winnerColor = '#ffcc00';
            
            if (gameState.player1.health > gameState.player2.health) {
                winnerMessage = '玩家一获胜！血量优势获胜！';
                winnerColor = '#ff6b6b';
            } else if (gameState.player2.health > gameState.player1.health) {
                winnerMessage = '玩家二获胜！血量优势获胜！';
                winnerColor = '#4ecdc4';
            } else {
                winnerMessage = '平局！双方血量相同！';
                winnerColor = '#ffcc00';
            }
            
            showMessage(winnerMessage, winnerColor);
            
            // 3秒后自动重启游戏
            setTimeout(() => {
                resetGame();
            }, GAME_END_DELAY);
        }

        // 选择BUFF
        // 保存BUFF选择（用于"再来一局"）
        let savedBuffSelection = {
            player1Buff: null,
            player2Buff: null
        };

        function selectBuff(buffType, player) {
            const buffOptions = document.querySelectorAll(`.buff-option[data-player="${player}"]`);
            buffOptions.forEach(option => {
                option.classList.remove('selected');
            });

            const selectedOption = document.querySelector(`.buff-option[data-buff="${buffType}"][data-player="${player}"]`);
            if (selectedOption) {
                selectedOption.classList.add('selected');
            }

            if (player === 1) {
                gameState.player1.buff = buffType;
                gameState.buffsSelected.player1 = true;
                savedBuffSelection.player1Buff = buffType;
            } else {
                gameState.player2.buff = buffType;
                gameState.buffsSelected.player2 = true;
                savedBuffSelection.player2Buff = buffType;
            }

            // 检查是否可以开始游戏
            checkIfCanStartGame();
        }

        // 检查是否可以开始游戏
        function checkIfCanStartGame() {
            if (gameState.buffsSelected.player1 && gameState.buffsSelected.player2) {
                startGameBtn.style.display = 'block';
            }
        }

        // 应用BUFF效果
        function applyBuffEffects() {
            // 应用玩家1的BUFF
            if (gameState.player1.buff && BUFFS[gameState.player1.buff]) {
                BUFFS[gameState.player1.buff].apply(gameState.player1);
                player1BuffIndicator.textContent = `BUFF: ${BUFFS[gameState.player1.buff].name}`;
                // 更新玩家1角色显示
                const player1RoleElement = document.getElementById('player1Role');
                if (player1RoleElement) {
                    player1RoleElement.textContent = BUFFS[gameState.player1.buff].name;
                }
            } else {
                // 应用初始值
                gameState.player1.maxHealth = INITIAL_VALUES.health;
                gameState.player1.health = INITIAL_VALUES.health;
                gameState.player1.maxEnergy = INITIAL_VALUES.energy;
                gameState.player1.energy = INITIAL_VALUES.energy;
                Object.assign(gameState.player1.buffData, INITIAL_VALUES);
            }
            
            // 应用玩家2的BUFF
            if (gameState.player2.buff && BUFFS[gameState.player2.buff]) {
                BUFFS[gameState.player2.buff].apply(gameState.player2);
                player2BuffIndicator.textContent = `BUFF: ${BUFFS[gameState.player2.buff].name}`;
                // 更新玩家2角色显示
                const player2RoleElement = document.getElementById('player2Role');
                if (player2RoleElement) {
                    player2RoleElement.textContent = BUFFS[gameState.player2.buff].name;
                }
            } else {
                // 应用初始值
                gameState.player2.maxHealth = INITIAL_VALUES.health;
                gameState.player2.health = INITIAL_VALUES.health;
                gameState.player2.maxEnergy = INITIAL_VALUES.energy;
                gameState.player2.energy = INITIAL_VALUES.energy;
                Object.assign(gameState.player2.buffData, INITIAL_VALUES);
            }
            
            // 更新UI显示
            updateSkillCosts();
            updateUI();
        }

        // 更新技能消耗显示
        function updateSkillCosts() {
            const player1AttackCostValue = gameState.player1.buffData.attackEnergyCost || INITIAL_VALUES.attackEnergyCost;
            const player1HealCostValue = gameState.player1.buffData.healEnergyCost || INITIAL_VALUES.healEnergyCost;
            const player2AttackCostValue = gameState.player2.buffData.attackEnergyCost || INITIAL_VALUES.attackEnergyCost;
            const player2HealCostValue = gameState.player2.buffData.healEnergyCost || INITIAL_VALUES.healEnergyCost;
            
            player1AttackCost.textContent = `消耗${player1AttackCostValue}能量`;
            player1HealCost.textContent = `消耗${player1HealCostValue}能量`;
            player2AttackCost.textContent = `消耗${player2AttackCostValue}能量`;
            player2HealCost.textContent = `消耗${player2HealCostValue}能量`;
        }

        // 开始游戏
        function startGame() {
            if (!gameState.buffsSelected.player1 || !gameState.buffsSelected.player2) {
                showMessage('请两位玩家都选择BUFF！', '#ffcc00');
                return;
            }
            
            // 记录游戏开始时间
            gameState.gameStartTime = Date.now();
            const startTime = new Date(gameState.gameStartTime);
            gameStartTimeElement.textContent = formatDateTime(startTime);
            gameDurationElement.textContent = '00:00';
            energyRecoveryRateElement.textContent = '2点/秒';
            
            // 重置能量回复阶段
            gameState.energyPhase = 0;
            gameState.currentEnergyRecoveryRate = 2;
            gameState.frenzyModeActive = false;

            // 显示时间显示区域
            document.getElementById('timeDisplay').style.display = 'flex';
            
            // 设置游戏模式显示
            let modeName = '标准模式';
            if (GAME_MODE === '180') {
                modeName = '扩展模式';
            } else if (GAME_MODE === '300') {
                modeName = '觉醒大乱斗';
            }
            gameModeDisplay.textContent = modeName;

            // 应用BUFF效果
            applyBuffEffects();

            // 隐藏游戏模式选择界面、时间线界面、角色介绍界面、BUFF选择界面和header
            document.querySelector('.header').style.display = 'none';
            document.getElementById('gameModeSelect').style.display = 'none';
            document.getElementById('gameModeTimeline').style.display = 'none';
            document.getElementById('buffIntroContainer').style.display = 'none';
            document.querySelector('.buff-selection').style.display = 'none';
            document.getElementById('versionHistory').style.display = 'none';
            document.getElementById('playerBaseStats').style.display = 'none';
            startGameBtn.style.display = 'none';

            // 显示游戏界面
            document.querySelector('.game-stats').style.display = 'grid';
            document.querySelector('.game-area-wrapper').style.display = 'block';
            document.querySelector('.controls-section').style.display = 'grid';
            document.querySelector('.game-info').style.display = 'block';
            
            // 重置样式类
            energyRecoveryCard.classList.remove('energy-recovery-display', 'frenzy-mode');
            gameAreaWrapper.classList.remove('frenzy-active');
            frenzyOverlay.classList.remove('active');
            
            // 初始化游戏
            gameState.playersList = [gameState.player1, gameState.player2];

            // 初始化金盾战神防御形态相关时间
            gameState.player1.lastDefenseHealTime = 0;
            gameState.player1.lastEnergyConsumeTime = Date.now();
            gameState.player2.lastDefenseHealTime = 0;
            gameState.player2.lastEnergyConsumeTime = Date.now();

            // 清理爆炸效果和火焰效果
            gameState.explosionEffects = [];
            gameState.fireBurnEffects = [];

            resizeCanvas();
            gameState.gameActive = true;
            
            // 开始游戏循环
            gameLoop();
            
            showMessage('游戏开始！', '#00ff00');
        }
