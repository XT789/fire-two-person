        // 绘制火柴人
        function drawStickman(x, y, color, direction, buffType) {
            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            // 检查是否是飞燕巨龙（魅影骑士觉醒buff）
            let player = null;
            if (x === gameState.player1.x && y === gameState.player1.y) {
                player = gameState.player1;
            } else if (x === gameState.player2.x && y === gameState.player2.y) {
                player = gameState.player2;
            }

            if (player && player.buffData && player.buffData.flyingDragon) {
                // 飞燕巨龙 - 绘制西方龙
                drawFlyingDragon(x, y, color, direction);
            } else if (buffType === 'machinegun') {
                // 机关枪手 - 拿着机关枪
                drawMachinegunner(x, y, color, direction);
            } else if (buffType === 'immortal') {
                // 不死战士 - 拿着盾牌
                drawImmortalWarrior(x, y, color, direction);
            } else if (buffType === 'assassin') {
                // 暗影杀手 - 拿着小刀
                drawAssassin(x, y, color, direction);
            } else if (buffType === 'ghostknight') {
                // 魅影骑士 - 骑马拿着弓箭
                drawGhostKnight(x, y, color, direction);
            } else if (buffType === 'sniper') {
                // 裂空神射手 - 拿着弓箭
                drawSniper(x, y, color, direction);
            } else if (buffType === 'starbreaker') {
                // 检查是否是行星飞船（六芒星裁者觉醒buff）
                let player = null;
                if (x === gameState.player1.x && y === gameState.player1.y) {
                    player = gameState.player1;
                } else if (x === gameState.player2.x && y === gameState.player2.y) {
                    player = gameState.player2;
                }

                if (player && player.buffData && player.buffData.planetarySpaceship) {
                    // 行星飞船 - 绘制外星飞船
                    drawSpaceship(x, y, color, direction);
                } else {
                    // 六芒星裁者 - 金色天使光环+金色法杖
                    drawStarbreaker(x, y, color, direction);
                }
            } else if (buffType === 'boomerangthrower') {
                // 回旋镖投手 - 金色回旋镖+披风
                drawBoomerangThrower(x, y, color, direction);
            } else if (buffType === 'goldshield') {
                // 金盾战神 - 双形态
                // 通过位置判断是哪个玩家，然后获取对应的形态
                let isDefenseForm = false;
                if (x === gameState.player1.x && y === gameState.player1.y) {
                    isDefenseForm = gameState.player1.form === 'defense';
                } else if (x === gameState.player2.x && y === gameState.player2.y) {
                    isDefenseForm = gameState.player2.form === 'defense';
                }
                drawGoldShieldWarrior(x, y, color, direction, isDefenseForm);
            } else if (buffType === 'bomber') {
                // 炸弹兵 - 双形态
                // 通过位置判断是哪个玩家，然后获取对应的形态和自爆状态
                let isPlaceForm = false;
                let isSelfDestructActive = false;
                let selfDestructRemaining = 0;
                if (x === gameState.player1.x && y === gameState.player1.y) {
                    isPlaceForm = gameState.player1.form === 'place';
                    isSelfDestructActive = gameState.player1.buffData.selfDestructActive || false;
                    if (isSelfDestructActive && gameState.player1.buffData.selfDestructStartTime) {
                        const currentTime = Date.now();
                        const duration = gameState.player1.buffData.selfDestructDuration || 3000;
                        selfDestructRemaining = Math.max(0, duration - (currentTime - gameState.player1.buffData.selfDestructStartTime));
                    }
                } else if (x === gameState.player2.x && y === gameState.player2.y) {
                    isPlaceForm = gameState.player2.form === 'place';
                    isSelfDestructActive = gameState.player2.buffData.selfDestructActive || false;
                    if (isSelfDestructActive && gameState.player2.buffData.selfDestructStartTime) {
                        const currentTime = Date.now();
                        const duration = gameState.player2.buffData.selfDestructDuration || 3000;
                        selfDestructRemaining = Math.max(0, duration - (currentTime - gameState.player2.buffData.selfDestructStartTime));
                    }
                }
                
                // 如果处于自爆状态，绘制大炸弹
                if (isSelfDestructActive) {
                    drawSelfDestructBomb(x, y, color, selfDestructRemaining);
                } else {
                    drawBomber(x, y, color, direction, isPlaceForm);
                }
            } else if (buffType === 'ironfist') {
                // 铁拳宗师 - 戴拳套
                drawIronFist(x, y, color, direction);
            }  else {
                // 默认火柴人（无BUFF）
                drawDefaultStickman(x, y, color, direction);
            }

            ctx.restore();
        }

        // 绘制默认火柴人（暗影杀手）
        function drawDefaultStickman(x, y, color, direction) {
            // 头部
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 手臂
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
            if (direction > 0) {
                ctx.lineTo(x + PLAYER_SIZE * 1.2, y - PLAYER_SIZE * 0.8);
                ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x + PLAYER_SIZE * 0.8, y + PLAYER_SIZE * 0.2);
            } else {
                ctx.lineTo(x - PLAYER_SIZE * 1.2, y - PLAYER_SIZE * 0.8);
                ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x - PLAYER_SIZE * 0.8, y + PLAYER_SIZE * 0.2);
            }
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();
        }

        // 绘制机关枪手
        function drawMachinegunner(x, y, color, direction) {
            // 牛仔帽
            const hatX = x;
            const hatY = y - PLAYER_SIZE * 2.6;
            const hatWidth = PLAYER_SIZE * 1.6;

            // 帽顶（圆顶）
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(hatX, hatY + PLAYER_SIZE * 0.15, PLAYER_SIZE * 0.35, 0, Math.PI * 2);
            ctx.stroke();

            // 帽檐（宽檐）
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(hatX, hatY, hatWidth * 0.5, PLAYER_SIZE * 0.25, 0, 0, Math.PI * 2);
            ctx.stroke();

            // 头部
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            // 机关枪（不要太长，有枪托和枪身）
            const gunOffset = PLAYER_SIZE * 1.0;
            const gunLength = PLAYER_SIZE * 1; // 缩短枪身长度
            const gunStockLength = PLAYER_SIZE * 0.8;

            if (direction > 0) {
                // 右朝向 - 右手持枪
                // 手臂
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.3);
                ctx.lineTo(x + gunOffset, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 枪托（后部）
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(x + gunOffset - gunStockLength, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x + gunOffset, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 枪身（主体）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x + gunOffset, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(x + gunOffset + gunLength, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 枪管（前端）
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(x + gunOffset + gunLength, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(x + gunOffset + gunLength + PLAYER_SIZE * 0.2, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 枪口
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x + gunOffset + gunLength + PLAYER_SIZE * 0.2, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x + gunOffset + gunLength + PLAYER_SIZE * 0.2, y - PLAYER_SIZE * 0.3);
                ctx.stroke();

                // 握把
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x + gunOffset, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(x + gunOffset - PLAYER_SIZE * 0.2, y);
                ctx.stroke();
            } else {
                // 左朝向 - 左手持枪
                // 手臂
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.3);
                ctx.lineTo(x - gunOffset, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 枪托（后部）
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(x - gunOffset + gunStockLength, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x - gunOffset, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 枪身（主体）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x - gunOffset, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(x - gunOffset - gunLength, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 枪管（前端）
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(x - gunOffset - gunLength, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(x - gunOffset - gunLength - PLAYER_SIZE * 0.2, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 枪口
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x - gunOffset - gunLength - PLAYER_SIZE * 0.2, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x - gunOffset - gunLength - PLAYER_SIZE * 0.2, y - PLAYER_SIZE * 0.3);
                ctx.stroke();

                // 握把
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x - gunOffset, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(x - gunOffset + PLAYER_SIZE * 0.2, y);
                ctx.stroke();
            }
        }

        // 绘制不死战士（持盾）
        function drawImmortalWarrior(x, y, color, direction) {
            // 头部
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            // 盾牌
            const shieldSize = PLAYER_SIZE * 1.5;
            const shieldX = direction > 0 ? x + PLAYER_SIZE * 0.8 : x - PLAYER_SIZE * 0.8;
            const shieldY = y - PLAYER_SIZE * 0.5;

            // 盾牌外框
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(shieldX - shieldSize * 0.3, shieldY - shieldSize * 0.6);
            ctx.lineTo(shieldX + shieldSize * 0.3, shieldY - shieldSize * 0.6);
            ctx.lineTo(shieldX + shieldSize * 0.5, shieldY);
            ctx.lineTo(shieldX + shieldSize * 0.3, shieldY + shieldSize * 0.6);
            ctx.lineTo(shieldX - shieldSize * 0.3, shieldY + shieldSize * 0.6);
            ctx.lineTo(shieldX - shieldSize * 0.5, shieldY);
            ctx.closePath();
            ctx.stroke();

            // 盾牌十字线
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(shieldX, shieldY - shieldSize * 0.4);
            ctx.lineTo(shieldX, shieldY + shieldSize * 0.4);
            ctx.moveTo(shieldX - shieldSize * 0.3, shieldY);
            ctx.lineTo(shieldX + shieldSize * 0.3, shieldY);
            ctx.stroke();

            // 另一只手臂（持盾）
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
            ctx.lineTo(shieldX, shieldY - shieldSize * 0.3);
            ctx.stroke();
        }

        // 绘制暗影杀手（手持小刀）
        function drawAssassin(x, y, color, direction) {
            // 头部
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            // 小刀
            const knifeLength = PLAYER_SIZE * 1.3;
            const knifeWidth = PLAYER_SIZE * 0.4;

            if (direction > 0) {
                // 右朝向 - 右手持小刀
                // 手臂（小刀和手的夹角不小于50°）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x + PLAYER_SIZE * 0.8, y - PLAYER_SIZE * 0.7);
                ctx.stroke();

                // 小刀刀身（与手臂成约50°角向上）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x + PLAYER_SIZE * 0.8, y - PLAYER_SIZE * 0.7);
                ctx.lineTo(x + PLAYER_SIZE * 1.8, y - PLAYER_SIZE * 1.6);
                ctx.stroke();

                // 小刀刀尖
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x + PLAYER_SIZE * 1.8, y - PLAYER_SIZE * 1.6);
                ctx.lineTo(x + PLAYER_SIZE * 2.0, y - PLAYER_SIZE * 1.7);
                ctx.stroke();

                // 刀柄
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x + PLAYER_SIZE * 0.7, y - PLAYER_SIZE * 0.6);
                ctx.lineTo(x + PLAYER_SIZE * 0.5, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 左手臂（自然下垂）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x - PLAYER_SIZE * 0.6, y + PLAYER_SIZE * 0.3);
                ctx.stroke();
            } else {
                // 左朝向 - 左手持小刀
                // 手臂（小刀和手的夹角不小于50°）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x - PLAYER_SIZE * 0.8, y - PLAYER_SIZE * 0.7);
                ctx.stroke();

                // 小刀刀身（与手臂成约50°角向上）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x - PLAYER_SIZE * 0.8, y - PLAYER_SIZE * 0.7);
                ctx.lineTo(x - PLAYER_SIZE * 1.8, y - PLAYER_SIZE * 1.6);
                ctx.stroke();

                // 小刀刀尖
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x - PLAYER_SIZE * 1.8, y - PLAYER_SIZE * 1.6);
                ctx.lineTo(x - PLAYER_SIZE * 2.0, y - PLAYER_SIZE * 1.7);
                ctx.stroke();

                // 刀柄
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x - PLAYER_SIZE * 0.7, y - PLAYER_SIZE * 0.6);
                ctx.lineTo(x - PLAYER_SIZE * 0.5, y - PLAYER_SIZE * 0.4);
                ctx.stroke();

                // 右手臂（自然下垂）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x + PLAYER_SIZE * 0.6, y + PLAYER_SIZE * 0.3);
                ctx.stroke();
            }
        }

        // 绘制魅影骑士（手持长矛和盾牌，头戴头盔）
        function drawGhostKnight(x, y, color, direction) {
            // 骑士头盔
            const helmetX = x;
            const helmetY = y - PLAYER_SIZE * 2;
            const helmetRadius = PLAYER_SIZE * 0.9;

            // 头盔顶部（半圆）
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(helmetX, helmetY - PLAYER_SIZE * 0.2, helmetRadius * 0.7, Math.PI, 0);
            ctx.stroke();

            // 头盔面罩（从半圆向下延伸）
            ctx.beginPath();
            ctx.moveTo(helmetX - helmetRadius * 0.7, helmetY - PLAYER_SIZE * 0.2);
            ctx.lineTo(helmetX - helmetRadius * 0.6, helmetY + PLAYER_SIZE * 0.4);
            ctx.lineTo(helmetX - helmetRadius * 0.3, helmetY + PLAYER_SIZE * 0.6);
            ctx.lineTo(helmetX + helmetRadius * 0.3, helmetY + PLAYER_SIZE * 0.6);
            ctx.lineTo(helmetX + helmetRadius * 0.6, helmetY + PLAYER_SIZE * 0.4);
            ctx.lineTo(helmetX + helmetRadius * 0.7, helmetY - PLAYER_SIZE * 0.2);
            ctx.stroke();

            // 头盔顶部装饰（小尖）
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(helmetX, helmetY - PLAYER_SIZE * 0.9);
            ctx.lineTo(helmetX, helmetY - PLAYER_SIZE * 0.2);
            ctx.stroke();

            // 头盔左右装饰纹
            ctx.beginPath();
            ctx.moveTo(helmetX - helmetRadius * 0.5, helmetY);
            ctx.lineTo(helmetX - helmetRadius * 0.4, helmetY + PLAYER_SIZE * 0.3);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(helmetX + helmetRadius * 0.5, helmetY);
            ctx.lineTo(helmetX + helmetRadius * 0.4, helmetY + PLAYER_SIZE * 0.3);
            ctx.stroke();

            // 身体
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            // 获取当前长矛类型和颜色
            const player = (x === gameState.player1.x) ? gameState.player1 : gameState.player2;
            const spearType = player.spearType || 'fire';
            const spearColor = spearType === 'fire' ? '#ff0000' : '#87CEEB'; // 火矛鲜红色，冰矛浅蓝色

            // 长矛
            const spearOffset = direction > 0 ? PLAYER_SIZE * 1.2 : -PLAYER_SIZE * 1.2;
            const spearLength = PLAYER_SIZE * 2.2;
            const spearTop = y - PLAYER_SIZE * 3.2;
            const spearBottom = y + PLAYER_SIZE * 0.3;

            // 长矛柄
            ctx.lineWidth = 4;
            ctx.strokeStyle = color;
            ctx.beginPath();
            ctx.moveTo(x + spearOffset, spearBottom);
            ctx.lineTo(x + spearOffset, spearTop);
            ctx.stroke();

            // 长矛尖刺（根据长矛类型显示颜色）
            ctx.lineWidth = 4;
            ctx.strokeStyle = spearColor;
            ctx.beginPath();
            ctx.moveTo(x + spearOffset, spearTop);
            ctx.lineTo(x + spearOffset, spearTop - PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 长矛尖头（三角形）
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x + spearOffset, spearTop - PLAYER_SIZE * 0.5);
            ctx.lineTo(x + spearOffset - PLAYER_SIZE * 0.15, spearTop - PLAYER_SIZE * 0.3);
            ctx.lineTo(x + spearOffset + PLAYER_SIZE * 0.15, spearTop - PLAYER_SIZE * 0.3);
            ctx.closePath();
            ctx.stroke();

            // 手臂（持长矛）
            ctx.lineWidth = 3;
            ctx.strokeStyle = color;
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
            ctx.lineTo(x + spearOffset * 0.5, y - PLAYER_SIZE * 0.3);
            ctx.lineTo(x + spearOffset, y - PLAYER_SIZE * 1.2);
            ctx.stroke();

            // 盾牌（颜色与玩家一致）
            const shieldSize = PLAYER_SIZE * 1.3;
            const shieldX = direction > 0 ? x - PLAYER_SIZE * 0.8 : x + PLAYER_SIZE * 0.8;
            const shieldY = y - PLAYER_SIZE * 0.5;

            // 盾牌外框（六边形）
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(shieldX - shieldSize * 0.3, shieldY - shieldSize * 0.5);
            ctx.lineTo(shieldX + shieldSize * 0.3, shieldY - shieldSize * 0.5);
            ctx.lineTo(shieldX + shieldSize * 0.5, shieldY);
            ctx.lineTo(shieldX + shieldSize * 0.3, shieldY + shieldSize * 0.5);
            ctx.lineTo(shieldX - shieldSize * 0.3, shieldY + shieldSize * 0.5);
            ctx.lineTo(shieldX - shieldSize * 0.5, shieldY);
            ctx.closePath();
            ctx.stroke();

            // 盾牌装饰线
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(shieldX, shieldY - shieldSize * 0.35);
            ctx.lineTo(shieldX, shieldY + shieldSize * 0.35);
            ctx.stroke();

            // 另一只手臂（持盾）
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
            ctx.lineTo(shieldX, shieldY - shieldSize * 0.2);
            ctx.stroke();
        }

        // 绘制裂空神射手（持弓箭）
        function drawSniper(x, y, color, direction) {
            // 获取当前玩家以检查觉醒buff
            let player = null;
            if (x === gameState.player1.x && y === gameState.player1.y) {
                player = gameState.player1;
            } else if (x === gameState.player2.x && y === gameState.player2.y) {
                player = gameState.player2;
            }

            // 检查是否是回复之箭或超级之弩
            const isHealingArrow = player && player.buffData && player.buffData.healingArrow;
            const isSuperCrossbow = player && player.buffData && player.buffData.superCrossbow;

            // 头部
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            if (isSuperCrossbow) {
                // 超级之弩：绘制金色诸葛弩
                const crossbowSize = PLAYER_SIZE * 1.6;
                const crossbowX = direction > 0 ? x + PLAYER_SIZE * 0.8 : x - PLAYER_SIZE * 0.8;
                const crossbowY = y - PLAYER_SIZE * 0.5;

                // 弩身（矩形）
                ctx.lineWidth = 4;
                ctx.strokeStyle = '#FFD700'; // 金色
                ctx.beginPath();
                ctx.moveTo(crossbowX, crossbowY - crossbowSize * 0.3);
                ctx.lineTo(crossbowX, crossbowY + crossbowSize * 0.3);
                ctx.stroke();

                // 弩架（横向支撑）
                ctx.beginPath();
                ctx.moveTo(crossbowX - crossbowSize * 0.4, crossbowY);
                ctx.lineTo(crossbowX + crossbowSize * 0.5, crossbowY);
                ctx.stroke();

                // 弩臂（弧形）
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(crossbowX + crossbowSize * 0.4, crossbowY, crossbowSize * 0.5,
                        direction > 0 ? -Math.PI * 0.6 : Math.PI * 0.6,
                        direction > 0 ? Math.PI * 0.6 : -Math.PI * 0.6);
                ctx.stroke();

                // 弩弦
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(crossbowX + crossbowSize * 0.4, crossbowY - crossbowSize * 0.47);
                ctx.lineTo(crossbowX + crossbowSize * 0.4, crossbowY + crossbowSize * 0.47);
                ctx.stroke();
            } else {
                // 普通弓箭或回复之箭（绿色大弓箭）
                const bowSize = isHealingArrow ? PLAYER_SIZE * 1.8 : PLAYER_SIZE * 1.5;
                const bowX = direction > 0 ? x + PLAYER_SIZE * 0.8 : x - PLAYER_SIZE * 0.8;
                const bowY = y - PLAYER_SIZE * 0.5;

                // 弓身
                ctx.lineWidth = 2;
                ctx.strokeStyle = isHealingArrow ? '#00FF00' : color;
                ctx.beginPath();
                ctx.arc(bowX, bowY, bowSize * 0.5,
                        direction > 0 ? -Math.PI * 0.7 : Math.PI * 0.7,
                        direction > 0 ? Math.PI * 0.7 : -Math.PI * 0.7);
                ctx.stroke();

                // 弓弦
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(bowX, bowY - bowSize * 0.47);
                ctx.lineTo(bowX, bowY + bowSize * 0.47);
                ctx.stroke();
            }

            // 手臂（持弓/弩）
            ctx.lineWidth = 3;
            ctx.strokeStyle = color;
            const weaponX = direction > 0 ? x + PLAYER_SIZE * 0.8 : x - PLAYER_SIZE * 0.8;
            const weaponY = y - PLAYER_SIZE * 0.5;
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
            ctx.lineTo(weaponX, weaponY - PLAYER_SIZE * 0.3);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
            ctx.lineTo(weaponX, weaponY + PLAYER_SIZE * 0.3);
            ctx.stroke();
        }

        // 绘制六芒星裁者（金色天使光环+金色法杖）
        function drawStarbreaker(x, y, color, direction) {
            // 头部
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            // 金色天使光环（在头顶上方）
            ctx.save();
            ctx.strokeStyle = '#ffd700'; // 金色
            ctx.lineWidth = 3;
            ctx.shadowColor = '#ffd700';
            ctx.shadowBlur = 15;

            const haloCenterX = x;
            const haloCenterY = y - PLAYER_SIZE * 2.8;
            const haloRadius = PLAYER_SIZE * 0.7;

            // 绘制光环（圆环）
            ctx.beginPath();
            ctx.arc(haloCenterX, haloCenterY, haloRadius, 0, Math.PI * 2);
            ctx.stroke();

            // 绘制光环内部装饰（小星星）
            ctx.lineWidth = 2;
            const starRadius = haloRadius * 0.4;
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI / 3) * i - Math.PI / 2;
                const starX = haloCenterX + starRadius * Math.cos(angle);
                const starY = haloCenterY + starRadius * Math.sin(angle);

                // 绘制小星星
                ctx.beginPath();
                ctx.arc(starX, starY, 2, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.restore();

            // 金色法杖
            const staffOffset = direction > 0 ? PLAYER_SIZE * 0.8 : -PLAYER_SIZE * 0.8;
            const staffX = x + staffOffset;
            const staffTop = y - PLAYER_SIZE * 3;
            const staffBottom = y + PLAYER_SIZE * 0.5;

            ctx.save();
            // 法杖柄
            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 4;
            ctx.shadowColor = '#ffd700';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.moveTo(staffX, staffBottom);
            ctx.lineTo(staffX, staffTop);
            ctx.stroke();

            // 法杖顶部宝石（六芒星形状）
            const gemRadius = PLAYER_SIZE * 0.5;
            const gemCenterY = staffTop - PLAYER_SIZE * 0.3;

            ctx.strokeStyle = '#ffeb3b';
            ctx.lineWidth = 3;
            ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
            ctx.shadowBlur = 20;

            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const outerAngle = (Math.PI / 3) * i - Math.PI / 2;
                const px = staffX + gemRadius * Math.cos(outerAngle);
                const py = gemCenterY + gemRadius * Math.sin(outerAngle);
                if (i === 0) {
                    ctx.moveTo(px, py);
                } else {
                    ctx.lineTo(px, py);
                }
            }
            ctx.closePath();
            ctx.stroke();
            ctx.fill();

            // 六芒星内圈
            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 2;
            const innerGemRadius = gemRadius * 0.5;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const innerAngle = (Math.PI / 3) * i + Math.PI / 6;
                const px = staffX + innerGemRadius * Math.cos(innerAngle);
                const py = gemCenterY + innerGemRadius * Math.sin(innerAngle);
                if (i === 0) {
                    ctx.moveTo(px, py);
                } else {
                    ctx.lineTo(px, py);
                }
            }
            ctx.closePath();
            ctx.stroke();

            // 法杖中段装饰
            ctx.strokeStyle = '#ffeb3b';
            ctx.lineWidth = 2;
            const decoY = staffBottom - (staffBottom - staffTop) * 0.4;
            ctx.beginPath();
            ctx.arc(staffX, decoY, 3, 0, Math.PI * 2);
            ctx.stroke();

            ctx.restore();

            // 手臂（持法杖）
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
            ctx.lineTo(staffX, y - PLAYER_SIZE * 0.3);
            ctx.stroke();
        }

        // 绘制回旋镖投手（手持金色回旋镖+披风）
        function drawBoomerangThrower(x, y, color, direction) {
            // 披风
            const capeWidth = PLAYER_SIZE * 1.8;
            const capeHeight = PLAYER_SIZE * 2;

            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.6;

            // 披风左侧
            ctx.beginPath();
            ctx.moveTo(x - PLAYER_SIZE * 0.3, y - PLAYER_SIZE * 0.8);
            ctx.quadraticCurveTo(x - capeWidth * 0.8, y, x - capeWidth * 0.6, y + capeHeight * 0.6);
            ctx.stroke();

            // 披风右侧
            ctx.beginPath();
            ctx.moveTo(x + PLAYER_SIZE * 0.3, y - PLAYER_SIZE * 0.8);
            ctx.quadraticCurveTo(x + capeWidth * 0.8, y, x + capeWidth * 0.6, y + capeHeight * 0.6);
            ctx.stroke();

            // 披风连接线
            ctx.beginPath();
            ctx.moveTo(x - capeWidth * 0.6, y + capeHeight * 0.6);
            ctx.lineTo(x + capeWidth * 0.6, y + capeHeight * 0.6);
            ctx.stroke();

            ctx.restore();

            // 头部
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            // 金色回旋镖（简笔画）
            const boomerangSize = PLAYER_SIZE * 0.8;
            const boomerangX = direction > 0 ? x + PLAYER_SIZE * 1.0 : x - PLAYER_SIZE * 1.0;
            const boomerangY = y - PLAYER_SIZE * 0.5;

            ctx.save();
            ctx.strokeStyle = '#ffd700'; // 金色
            ctx.lineWidth = 3;

            // 简化的回旋镖简笔画（三叉形状）
            ctx.beginPath();
            // 中间叶片
            ctx.moveTo(boomerangX, boomerangY - boomerangSize * 0.8);
            ctx.lineTo(boomerangX, boomerangY + boomerangSize * 0.3);

            // 右上叶片
            ctx.moveTo(boomerangX, boomerangY);
            ctx.lineTo(boomerangX + boomerangSize * 0.8, boomerangY - boomerangSize * 0.5);

            // 左下叶片
            ctx.moveTo(boomerangX, boomerangY);
            ctx.lineTo(boomerangX - boomerangSize * 0.8, boomerangY + boomerangSize * 0.5);

            ctx.stroke();

            // 回旋镖中心点
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.arc(boomerangX, boomerangY, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();

            // 手臂（指向回旋镖）
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 0.8);
            ctx.lineTo(boomerangX, boomerangY);
            ctx.stroke();
        }

        // 绘制外星飞船（行星飞船觉醒buff效果）
        function drawSpaceship(x, y, color, direction) {
            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            // 飞船主体（椭圆形）
            const bodyWidth = PLAYER_SIZE * 2.5;
            const bodyHeight = PLAYER_SIZE * 0.8;
            const bodyX = x;
            const bodyY = y - PLAYER_SIZE * 0.3;

            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.ellipse(bodyX, bodyY, bodyWidth * 0.5, bodyHeight * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // 飞船头部（三角形）
            const headX = bodyX + direction * bodyWidth * 0.6;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(headX, bodyY);
            ctx.lineTo(headX - direction * PLAYER_SIZE * 0.5, bodyY - PLAYER_SIZE * 0.4);
            ctx.lineTo(headX - direction * PLAYER_SIZE * 0.5, bodyY + PLAYER_SIZE * 0.4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // 飞船座舱（圆形）
            const cockpitX = bodyX;
            const cockpitY = bodyY - PLAYER_SIZE * 0.2;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.beginPath();
            ctx.arc(cockpitX, cockpitY, PLAYER_SIZE * 0.25, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // 飞船翅膀（左右）
            const wingX = bodyX;
            const wingY = bodyY + PLAYER_SIZE * 0.2;
            const wingWidth = PLAYER_SIZE * 1.8;
            const wingHeight = PLAYER_SIZE * 0.6;

            // 左翼
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(wingX - PLAYER_SIZE * 0.3, wingY);
            ctx.lineTo(wingX - wingWidth * 0.6, wingY + wingHeight * 0.7);
            ctx.lineTo(wingX - wingWidth * 0.3, wingY + wingHeight * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // 右翼
            ctx.beginPath();
            ctx.moveTo(wingX + PLAYER_SIZE * 0.3, wingY);
            ctx.lineTo(wingX + wingWidth * 0.6, wingY + wingHeight * 0.7);
            ctx.lineTo(wingX + wingWidth * 0.3, wingY + wingHeight * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // 飞船引擎（后方圆形）
            const engineX = bodyX - direction * bodyWidth * 0.5;
            const engineY = bodyY;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(engineX, engineY, PLAYER_SIZE * 0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // 引擎火焰效果
            ctx.fillStyle = 'rgba(255, 100, 0, 0.6)';
            ctx.beginPath();
            ctx.arc(engineX - direction * PLAYER_SIZE * 0.3, engineY, PLAYER_SIZE * 0.15, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }

        // 绘制金盾战神（双形态）
        function drawGoldShieldWarrior(x, y, color, direction, isDefenseForm) {
            // 小帽子
            const hatX = x;
            const hatY = y - PLAYER_SIZE * 2.8;
            const hatWidth = PLAYER_SIZE * 1.2;
            const hatHeight = PLAYER_SIZE * 0.4;

            ctx.strokeStyle = color;
            ctx.lineWidth = 2;

            // 帽顶
            ctx.beginPath();
            ctx.arc(hatX, hatY + PLAYER_SIZE * 0.1, hatWidth * 0.4, 0, Math.PI * 2);
            ctx.stroke();

            // 帽檐
            ctx.beginPath();
            ctx.ellipse(hatX, hatY, hatWidth * 0.5, hatHeight * 0.5, 0, 0, Math.PI * 2);
            ctx.stroke();

            // 帽子中央金色小盾牌（不发光）
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(hatX, hatY, PLAYER_SIZE * 0.15, 0, Math.PI * 2);
            ctx.fill();

            // 头部
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            if (isDefenseForm) {
                // 防御形态：双手同向手持一个大圣盾（攻击形态的1.5倍）
                const shieldSize = PLAYER_SIZE * 1.5 * 1.5;
                const shieldX = direction > 0 ? x + PLAYER_SIZE * 0.8 : x - PLAYER_SIZE * 0.8;
                const shieldY = y - PLAYER_SIZE * 0.3;

                // 双手同向持盾
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.6);
                ctx.lineTo(shieldX - direction * PLAYER_SIZE * 0.3, shieldY - shieldSize * 0.4);
                ctx.moveTo(x, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(shieldX - direction * PLAYER_SIZE * 0.3, shieldY + shieldSize * 0.2);
                ctx.stroke();

                // 大圣盾
                ctx.save();

                // 检查是否正在长按攻击键（发光）
                const currentPlayerIsPlayer1 = (x === gameState.player1.x && y === gameState.player1.y);
                let isHolding = false;

                if (currentPlayerIsPlayer1) {
                    isHolding = gameState.keysPressed.has('KeyF') && gameState.player1.buffData.goldshield && gameState.player1.form === 'defense';
                } else {
                    isHolding = gameState.keysPressed.has('KeyN') && gameState.player2.buffData.goldshield && gameState.player2.form === 'defense';
                }

                if (isHolding) {
                    // 发光效果
                    ctx.shadowColor = color;
                    ctx.shadowBlur = 20;
                    ctx.fillStyle = `rgba(${parseInt(color.slice(1,3),16)}, ${parseInt(color.slice(3,5),16)}, ${parseInt(color.slice(5,7),16)}, 0.8)`;
                    ctx.strokeStyle = color;
                } else {
                    ctx.fillStyle = `rgba(${parseInt(color.slice(1,3),16)}, ${parseInt(color.slice(3,5),16)}, ${parseInt(color.slice(5,7),16)}, 0.3)`;
                    ctx.strokeStyle = color;
                }

                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(shieldX - shieldSize * 0.5, shieldY - shieldSize * 0.6, shieldSize, shieldSize * 1.2, 5);
                ctx.fill();
                ctx.stroke();

                // 盾牌内部装饰
                ctx.beginPath();
                ctx.arc(shieldX, shieldY, shieldSize * 0.3, 0, Math.PI * 2);
                ctx.stroke();

                ctx.restore();
            } else {
                // 攻击形态：两只手各持一个圣盾
                const shieldSize = PLAYER_SIZE * 1.5;
                const shield1X = direction > 0 ? x + PLAYER_SIZE * 1.0 : x - PLAYER_SIZE * 0.5;
                const shield1Y = y - PLAYER_SIZE * 0.8;
                const shield2X = direction > 0 ? x + PLAYER_SIZE * 0.8 : x - PLAYER_SIZE * 1.0;
                const shield2Y = y + PLAYER_SIZE * 0.2;

                // 左手持第一个圣盾
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.6);
                ctx.lineTo(shield1X - direction * PLAYER_SIZE * 0.3, shield1Y);
                ctx.stroke();

                // 右手持第二个圣盾
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(shield2X - direction * PLAYER_SIZE * 0.3, shield2Y);
                ctx.stroke();

                // 第一个圣盾
                ctx.fillStyle = `rgba(${parseInt(color.slice(1,3),16)}, ${parseInt(color.slice(3,5),16)}, ${parseInt(color.slice(5,7),16)}, 0.5)`;
                ctx.strokeStyle = color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(shield1X - shieldSize * 0.4, shield1Y - shieldSize * 0.5, shieldSize * 0.8, shieldSize, 4);
                ctx.fill();
                ctx.stroke();

                // 第二个圣盾
                ctx.beginPath();
                ctx.roundRect(shield2X - shieldSize * 0.4, shield2Y - shieldSize * 0.5, shieldSize * 0.8, shieldSize, 4);
                ctx.fill();
                ctx.stroke();
            }
        }

        // 绘制炸弹兵（双形态）
        function drawBomber(x, y, color, direction, isPlaceForm) {
            // 头部
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            if (isPlaceForm) {
                // 放置模式：双手拿着一个定时炸弹
                const bombSize = PLAYER_SIZE * 0.8;
                const bombX = direction > 0 ? x + PLAYER_SIZE * 0.7 : x - PLAYER_SIZE * 0.7;
                const bombY = y - PLAYER_SIZE * 0.4;

                // 双手持炸弹
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.6);
                ctx.lineTo(bombX - direction * PLAYER_SIZE * 0.2, bombY - bombSize * 0.3);
                ctx.moveTo(x, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(bombX - direction * PLAYER_SIZE * 0.2, bombY + bombSize * 0.3);
                ctx.stroke();

                // 定时炸弹
                ctx.fillStyle = color;
                ctx.strokeStyle = color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(bombX, bombY, bombSize, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                // 炸弹引线
                ctx.beginPath();
                ctx.moveTo(bombX, bombY - bombSize);
                ctx.lineTo(bombX, bombY - bombSize * 1.5);
                ctx.stroke();

                // 定时器显示（简化）
                ctx.fillStyle = '#FFFFFF';
                ctx.font = '10px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('T', bombX, bombY + 3);
            } else {
                // 投掷模式：单手拿着一个炸弹
                const bombSize = PLAYER_SIZE * 0.6;
                const bombX = direction > 0 ? x + PLAYER_SIZE * 0.9 : x - PLAYER_SIZE * 0.9;
                const bombY = y - PLAYER_SIZE * 0.5;

                // 单手持炸弹
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.6);
                ctx.lineTo(bombX - direction * PLAYER_SIZE * 0.2, bombY);
                ctx.stroke();

                // 另一只手自然下垂
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.4);
                ctx.lineTo(x - direction * PLAYER_SIZE * 0.5, y + PLAYER_SIZE * 0.1);
                ctx.stroke();

                // 炸弹
                ctx.fillStyle = color;
                ctx.strokeStyle = color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(bombX, bombY, bombSize, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                // 炸弹引线
                ctx.beginPath();
                ctx.moveTo(bombX, bombY - bombSize);
                ctx.lineTo(bombX, bombY - bombSize * 1.5);
                ctx.stroke();

            }
        }

        // 绘制自爆状态的大炸弹
        function drawSelfDestructBomb(x, y, color, remainingTime) {
            const bombSize = PLAYER_SIZE * 1.5;
            
            ctx.fillStyle = color;
            ctx.strokeStyle = color;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(x, y, bombSize, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.beginPath();
            ctx.arc(x - bombSize * 0.3, y - bombSize * 0.3, bombSize * 0.4, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = '#333333';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, y - bombSize);
            ctx.lineTo(x, y - bombSize * 1.8);
            ctx.stroke();
            
            ctx.fillStyle = '#FF6600';
            ctx.beginPath();
            ctx.arc(x, y - bombSize * 1.9, 5, 0, Math.PI * 2);
            ctx.fill();
            
            const countdownText = (remainingTime / 1000).toFixed(1);
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 3;
            ctx.font = 'bold 24px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.strokeText(countdownText, x, y);
            ctx.fillText(countdownText, x, y);
            
            if (remainingTime < 1000) {
                const alpha = 0.5 + Math.sin(Date.now() * 0.01) * 0.3;
                ctx.fillStyle = `rgba(255, 0, 0, ${alpha})`;
                ctx.beginPath();
                ctx.arc(x, y, bombSize * 1.2, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // 绘制铁拳宗师（戴拳套）
        function drawIronFist(x, y, color, direction) {
            const gloveSize = PLAYER_SIZE * 0.7;
            const currentTime = Date.now();

            let player = null;
            let isPunching = false;
            let punchPhase = 0;
            let punchProgress = 0;
            let isCharging = false;

            if (x === gameState.player1.x && y === gameState.player1.y) {
                player = gameState.player1;
            } else if (x === gameState.player2.x && y === gameState.player2.y) {
                player = gameState.player2;
            }

            if (player && player.buffData.ironfist) {
                isPunching = player.isPunching || false;
                punchPhase = player.punchPhase || 0;
                punchProgress = player.punchProgress || 0;
                isCharging = player.isCharging || false;
            }

            // 觉醒buff特效检测
            const hasBerserkerFist = player && player.buffData.berserkerFist;
            const hasSteelBody = player && player.buffData.steelBody;
            const hasMarsFist = player && player.buffData.marsFist;

            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 3;

            // 头部
            ctx.beginPath();
            ctx.arc(x, y - PLAYER_SIZE * 2, PLAYER_SIZE * 0.8, 0, Math.PI * 2);
            ctx.stroke();

            // 觉醒buff特效 - 头顶图标
            if (hasBerserkerFist) {
                // 狂暴之拳：燃烧的拳头图标
                ctx.fillStyle = '#ff6b35';
                ctx.beginPath();
                ctx.arc(x, y - PLAYER_SIZE * 2.8, PLAYER_SIZE * 0.35, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#ffcc00';
                ctx.beginPath();
                ctx.arc(x, y - PLAYER_SIZE * 2.8, PLAYER_SIZE * 0.2, 0, Math.PI * 2);
                ctx.fill();
                // 火焰效果
                ctx.strokeStyle = '#ff4500';
                ctx.lineWidth = 2;
                for (let i = 0; i < 3; i++) {
                    ctx.beginPath();
                    ctx.moveTo(x + (i - 1) * 8, y - PLAYER_SIZE * 3);
                    ctx.lineTo(x + (i - 1) * 5, y - PLAYER_SIZE * 3.4);
                    ctx.stroke();
                }
            } else if (hasSteelBody) {
                // 钢铁之躯：金属盾牌图标
                ctx.fillStyle = '#a8a8a8';
                ctx.beginPath();
                ctx.arc(x, y - PLAYER_SIZE * 2.8, PLAYER_SIZE * 0.35, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#d4d4d4';
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 3.1);
                ctx.lineTo(x + PLAYER_SIZE * 0.25, y - PLAYER_SIZE * 2.8);
                ctx.lineTo(x, y - PLAYER_SIZE * 2.5);
                ctx.lineTo(x - PLAYER_SIZE * 0.25, y - PLAYER_SIZE * 2.8);
                ctx.closePath();
                ctx.fill();
            } else if (hasMarsFist) {
                // 火星大力拳：岩浆拳头图标
                const gradient = ctx.createRadialGradient(x, y - PLAYER_SIZE * 2.8, 0, x, y - PLAYER_SIZE * 2.8, PLAYER_SIZE * 0.35);
                gradient.addColorStop(0, '#ff6b35');
                gradient.addColorStop(0.5, '#ff4500');
                gradient.addColorStop(1, '#cc0000');
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(x, y - PLAYER_SIZE * 2.8, PLAYER_SIZE * 0.35, 0, Math.PI * 2);
                ctx.fill();
            }

            // 钢铁之躯：金属装甲效果
            if (hasSteelBody) {
                ctx.fillStyle = 'rgba(168, 168, 168, 0.3)';
                ctx.beginPath();
                ctx.ellipse(x, y - PLAYER_SIZE * 0.3, PLAYER_SIZE * 0.6, PLAYER_SIZE * 0.8, 0, 0, Math.PI * 2);
                ctx.fill();
            }

            // 身体
            ctx.beginPath();
            ctx.moveTo(x, y - PLAYER_SIZE * 1.2);
            ctx.lineTo(x, y + PLAYER_SIZE * 0.5);
            ctx.stroke();

            // 腿
            ctx.beginPath();
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x - PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.moveTo(x, y + PLAYER_SIZE * 0.5);
            ctx.lineTo(x + PLAYER_SIZE * 0.7, y + PLAYER_SIZE * 1.5);
            ctx.stroke();

            // 手臂和拳套
            ctx.lineWidth = 2;

            if (isPunching) {
                // 攻击动画
                const isFinalPunch = (punchPhase === 4);
                const fistOffsetY = isFinalPunch ? 0 : ((punchPhase % 2 === 0) ? -PLAYER_SIZE * 0.3 : PLAYER_SIZE * 0.2);
                const fistExtend = PLAYER_SIZE * 0.5 + (punchProgress * PLAYER_SIZE * 0.5);
                const currentGloveSize = isFinalPunch ? gloveSize * 1.5 : gloveSize;

                if (!isFinalPunch) {
                    // 前4拳：交替上下挥拳
                    // 左手
                    ctx.beginPath();
                    ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                    ctx.lineTo(x + direction * fistExtend * 0.7, y - PLAYER_SIZE * 0.5 + fistOffsetY * 0.5);
                    ctx.stroke();

                    // 右手
                    ctx.beginPath();
                    ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                    ctx.lineTo(x + direction * fistExtend, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5);
                    ctx.stroke();

                    // 拳套 - 根据觉醒buff显示不同效果
                    if (hasBerserkerFist) {
                        // 狂暴之拳：火焰拳套
                        const fireGradient = ctx.createRadialGradient(
                            x + direction * fistExtend * 1.1, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5, 0,
                            x + direction * fistExtend * 1.1, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5, currentGloveSize
                        );
                        fireGradient.addColorStop(0, '#ffffff');
                        fireGradient.addColorStop(0.3, '#ffcc00');
                        fireGradient.addColorStop(0.7, '#ff6b35');
                        fireGradient.addColorStop(1, '#ff4500');
                        ctx.fillStyle = fireGradient;
                    } else if (hasSteelBody) {
                        // 钢铁之躯：金属拳套
                        const metalGradient = ctx.createRadialGradient(
                            x + direction * fistExtend * 1.1 - 3, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5 - 3, 0,
                            x + direction * fistExtend * 1.1, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5, currentGloveSize
                        );
                        metalGradient.addColorStop(0, '#ffffff');
                        metalGradient.addColorStop(0.3, '#d4d4d4');
                        metalGradient.addColorStop(0.7, '#a8a8a8');
                        metalGradient.addColorStop(1, '#707070');
                        ctx.fillStyle = metalGradient;
                    } else if (hasMarsFist) {
                        // 火星大力拳：岩浆拳套
                        const lavaGradient = ctx.createRadialGradient(
                            x + direction * fistExtend * 1.1, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5, 0,
                            x + direction * fistExtend * 1.1, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5, currentGloveSize
                        );
                        lavaGradient.addColorStop(0, '#ffcc00');
                        lavaGradient.addColorStop(0.4, '#ff6b35');
                        lavaGradient.addColorStop(0.7, '#ff4500');
                        lavaGradient.addColorStop(1, '#cc0000');
                        ctx.fillStyle = lavaGradient;
                    } else {
                        ctx.fillStyle = color;
                    }
                    ctx.beginPath();
                    ctx.arc(x + direction * fistExtend * 1.1, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5, currentGloveSize, 0, Math.PI * 2);
                    ctx.fill();

                    // 狂暴之拳：火焰尾迹
                    if (hasBerserkerFist && punchProgress > 0.2) {
                        ctx.strokeStyle = `rgba(255, 107, 53, ${0.3 * punchProgress})`;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.moveTo(x + direction * PLAYER_SIZE * 0.5, y - PLAYER_SIZE * 0.5);
                        ctx.lineTo(x + direction * fistExtend * 1.1, y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5);
                        ctx.stroke();
                    }
                } else {
                    // 第5拳：从双手中间弹出的大拳套
                    // 双手向前推出
                    ctx.beginPath();
                    ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                    ctx.lineTo(x + direction * fistExtend, y - PLAYER_SIZE * 0.5);
                    ctx.stroke();

                    // 火星大力拳：第5拳巨型岩浆拳头（3倍大小）
                    const finalGloveSize = hasMarsFist ? gloveSize * 3 : currentGloveSize;

                    // 大拳套（从双手中间弹出）- 根据觉醒buff显示不同效果
                    if (hasBerserkerFist) {
                        const fireGradient = ctx.createRadialGradient(
                            x + direction * fistExtend * 1.15, y - PLAYER_SIZE * 0.5, 0,
                            x + direction * fistExtend * 1.15, y - PLAYER_SIZE * 0.5, finalGloveSize
                        );
                        fireGradient.addColorStop(0, '#ffffff');
                        fireGradient.addColorStop(0.3, '#ffcc00');
                        fireGradient.addColorStop(0.7, '#ff6b35');
                        fireGradient.addColorStop(1, '#ff4500');
                        ctx.fillStyle = fireGradient;
                    } else if (hasSteelBody) {
                        const metalGradient = ctx.createRadialGradient(
                            x + direction * fistExtend * 1.15 - 3, y - PLAYER_SIZE * 0.5 - 3, 0,
                            x + direction * fistExtend * 1.15, y - PLAYER_SIZE * 0.5, finalGloveSize
                        );
                        metalGradient.addColorStop(0, '#ffffff');
                        metalGradient.addColorStop(0.3, '#d4d4d4');
                        metalGradient.addColorStop(0.7, '#a8a8a8');
                        metalGradient.addColorStop(1, '#707070');
                        ctx.fillStyle = metalGradient;
                    } else if (hasMarsFist) {
                        // 火星大力拳：岩浆大拳头
                        const lavaGradient = ctx.createRadialGradient(
                            x + direction * fistExtend * 1.15, y - PLAYER_SIZE * 0.5, 0,
                            x + direction * fistExtend * 1.15, y - PLAYER_SIZE * 0.5, finalGloveSize
                        );
                        lavaGradient.addColorStop(0, '#ffcc00');
                        lavaGradient.addColorStop(0.3, '#ff6b35');
                        lavaGradient.addColorStop(0.6, '#ff4500');
                        lavaGradient.addColorStop(1, '#cc0000');
                        ctx.fillStyle = lavaGradient;

                        // 岩浆溅射粒子
                        if (punchProgress > 0.2) {
                            for (let i = 0; i < 5; i++) {
                                const angle = (Math.PI * 2 / 5) * i + punchProgress * 0.5;
                                const distance = 5 + punchProgress * 15;
                                ctx.fillStyle = `rgba(255, 107, 53, ${0.5 * (1 - punchProgress)})`;
                                ctx.beginPath();
                                ctx.arc(
                                    x + direction * fistExtend * 1.15 + Math.cos(angle) * distance,
                                    y - PLAYER_SIZE * 0.5 + Math.sin(angle) * distance,
                                    2 + punchProgress * 2, 0, Math.PI * 2
                                );
                                ctx.fill();
                            }
                        }
                    } else {
                        ctx.fillStyle = color;
                    }
                    ctx.beginPath();
                    ctx.arc(x + direction * fistExtend * 1.15, y - PLAYER_SIZE * 0.5, finalGloveSize, 0, Math.PI * 2);
                    ctx.fill();

                    // 冲击波效果
                    if (punchProgress > 0.3) {
                        const waveSize = (punchProgress - 0.3) * PLAYER_SIZE * (hasMarsFist ? 3 : 2);
                        const waveAlpha = (1 - (punchProgress - 0.3) / 0.7) * 0.5;
                        ctx.strokeStyle = hasMarsFist ? '#ff6b35' : color;
                        ctx.lineWidth = 3;
                        ctx.globalAlpha = waveAlpha;
                        ctx.beginPath();
                        ctx.arc(x + direction * fistExtend * 1.15, y - PLAYER_SIZE * 0.5, waveSize, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.globalAlpha = 1;
                    }
                }
            } else {
                // 待机状态：双手自然下垂，拳套在身侧
                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x + direction * PLAYER_SIZE * 0.8, y - PLAYER_SIZE * 0.2);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(x, y - PLAYER_SIZE * 0.5);
                ctx.lineTo(x - direction * PLAYER_SIZE * 0.3, y + PLAYER_SIZE * 0.1);
                ctx.stroke();

                // 拳套 - 右手（朝向前方）- 根据觉醒buff显示不同效果
                if (hasBerserkerFist) {
                    const fireGradient = ctx.createRadialGradient(
                        x + direction * PLAYER_SIZE * 0.9, y - PLAYER_SIZE * 0.1, 0,
                        x + direction * PLAYER_SIZE * 0.9, y - PLAYER_SIZE * 0.1, gloveSize
                    );
                    fireGradient.addColorStop(0, '#ffffff');
                    fireGradient.addColorStop(0.3, '#ffcc00');
                    fireGradient.addColorStop(0.7, '#ff6b35');
                    fireGradient.addColorStop(1, '#ff4500');
                    ctx.fillStyle = fireGradient;
                } else if (hasSteelBody) {
                    const metalGradient = ctx.createRadialGradient(
                        x + direction * PLAYER_SIZE * 0.9 - 3, y - PLAYER_SIZE * 0.1 - 3, 0,
                        x + direction * PLAYER_SIZE * 0.9, y - PLAYER_SIZE * 0.1, gloveSize
                    );
                    metalGradient.addColorStop(0, '#ffffff');
                    metalGradient.addColorStop(0.3, '#d4d4d4');
                    metalGradient.addColorStop(0.7, '#a8a8a8');
                    metalGradient.addColorStop(1, '#707070');
                    ctx.fillStyle = metalGradient;
                } else if (hasMarsFist) {
                    const lavaGradient = ctx.createRadialGradient(
                        x + direction * PLAYER_SIZE * 0.9, y - PLAYER_SIZE * 0.1, 0,
                        x + direction * PLAYER_SIZE * 0.9, y - PLAYER_SIZE * 0.1, gloveSize
                    );
                    lavaGradient.addColorStop(0, '#ffcc00');
                    lavaGradient.addColorStop(0.4, '#ff6b35');
                    lavaGradient.addColorStop(0.7, '#ff4500');
                    lavaGradient.addColorStop(1, '#cc0000');
                    ctx.fillStyle = lavaGradient;
                } else {
                    ctx.fillStyle = color;
                }
                ctx.beginPath();
                ctx.arc(x + direction * PLAYER_SIZE * 0.9, y - PLAYER_SIZE * 0.1, gloveSize, 0, Math.PI * 2);
                ctx.fill();

                // 拳套 - 左手
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(x - direction * PLAYER_SIZE * 0.4, y + PLAYER_SIZE * 0.15, gloveSize, 0, Math.PI * 2);
                ctx.fill();
            }

            // 绘制眩晕效果
            if (player && player.stunned && currentTime < player.stunEndTime) {
                const stunRemaining = (player.stunEndTime - currentTime) / 1000;
                const stunRemainingText = stunRemaining.toFixed(1);
                
                // 眩晕图标（蓝色圆圈，放在人物头旁侧）
                const stunIconX = x + (player.direction > 0 ? PLAYER_SIZE * 0.8 : -PLAYER_SIZE * 0.8);
                const stunIconY = y - PLAYER_SIZE * 0.8;
                ctx.fillStyle = '#1976d2';
                ctx.beginPath();
                ctx.arc(stunIconX, stunIconY, PLAYER_SIZE * 0.35, 0, Math.PI * 2);
                ctx.fill();
                
                // 眩晕图标边框
                ctx.strokeStyle = '#90caf9';
                ctx.lineWidth = 3;
                ctx.stroke();
                
                // 眩晕符号（Z）
                ctx.fillStyle = '#ffffff';
                ctx.font = `bold ${PLAYER_SIZE * 0.4}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('Z', stunIconX, stunIconY);
                
                // 眩晕倒计时（放在人物底部，字体更大）
                ctx.fillStyle = '#ff4444';
                ctx.font = `bold ${PLAYER_SIZE * 0.8}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'top';
                ctx.fillText(`${stunRemainingText}s`, x, y + PLAYER_SIZE * 1.2);
            }
        }

        // 创建铁拳宗师特效
        function createIronFistEffect(startX, startY, endX, endY, color, duration, direction, isFinalPunch = false) {
            const particles = [];
            const particleCount = 12;
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    offsetX: (Math.random() - 0.5) * 40,
                    offsetY: (Math.random() - 0.5) * 40,
                    size: 2 + Math.random() * 4,
                    delay: Math.random() * 80
                });
            }

            gameState.ironFistEffects.push({
                type: 'fist',
                startX: startX,
                startY: startY,
                endX: endX,
                endY: endY,
                color: color,
                duration: duration,
                direction: direction,
                isFinalPunch: isFinalPunch,
                particles: particles,
                startTime: Date.now()
            });

            // 创建独立粒子特效，持续300ms
            gameState.ironFistEffects.push({
                type: 'particle',
                startX: startX,
                startY: startY,
                endX: endX,
                endY: endY,
                color: color,
                duration: 300,
                direction: direction,
                isFinalPunch: isFinalPunch,
                particles: particles,
                startTime: Date.now()
            });
        }

        // 绘制铁拳宗师特效（拳套弹射+粒子）
        function drawIronFistEffect(effect) {
            const currentTime = Date.now();
            const elapsed = currentTime - effect.startTime;
            const progress = Math.min(elapsed / effect.duration, 1);
            const gloveSize = PLAYER_SIZE * 0.6;

            ctx.save();

            if (effect.type === 'fist') {
                // 拳套弹射特效
                const startX = effect.startX;
                const startY = effect.startY;
                const endX = effect.endX;
                const endY = effect.endY;
                const currentX = startX + (endX - startX) * progress;
                const currentY = startY + (endY - startY) * progress;

                // 拳套拖尾粒子
                const trailCount = 5;
                for (let i = 0; i < trailCount; i++) {
                    const trailProgress = Math.max(0, progress - i * 0.05);
                    const trailX = startX + (endX - startX) * trailProgress;
                    const trailY = startY + (endY - startY) * trailProgress;
                    const trailAlpha = (1 - i / trailCount) * 0.4;
                    const trailSize = gloveSize * (1 - i / trailCount * 0.5);

                    ctx.fillStyle = effect.color + Math.floor(trailAlpha * 255).toString(16).padStart(2, '0');
                    ctx.beginPath();
                    ctx.arc(trailX, trailY, trailSize, 0, Math.PI * 2);
                    ctx.fill();
                }

                // 拳套本体
                ctx.fillStyle = effect.color;
                ctx.shadowColor = effect.color;
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(currentX, currentY, gloveSize, 0, Math.PI * 2);
                ctx.fill();

                // 拳套高光
                ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
                ctx.beginPath();
                ctx.arc(currentX - gloveSize * 0.2, currentY - gloveSize * 0.2, gloveSize * 0.3, 0, Math.PI * 2);
                ctx.fill();

            } else if (effect.type === 'particle') {
                // 粒子特效 - 沿着拳套路径移动
                const particleList = effect.particles || [];
                particleList.forEach(p => {
                    const pElapsed = elapsed - p.delay;
                    if (pElapsed < 0) return;
                    const pProgress = Math.min(pElapsed / effect.duration, 1);
                    // 粒子沿着从start到end的路径移动
                    const pX = effect.startX + (effect.endX - effect.startX) * pProgress + p.offsetX;
                    const pY = effect.startY + (effect.endY - effect.startY) * pProgress + p.offsetY;
                    const pAlpha = (1 - pProgress) * 0.7;
                    const pSize = p.size * (1 - pProgress * 0.4);

                    ctx.fillStyle = `rgba(255, 255, 255, ${pAlpha})`;
                    ctx.beginPath();
                    ctx.arc(pX, pY, pSize, 0, Math.PI * 2);
                    ctx.fill();
                });
            }

            ctx.restore();
        }

        // 绘制投射物
        function drawProjectile(x, y, color, isBoomerang = false, isSpear = false, spearType = 'fire', speedX = 1, speedY = 0, isGoldShield = false, size = PROJECTILE_SIZE, isRocket = false, isSmallRocket = false, arrowHeadColor = null, isLaser = false, boomerangScale = 1, isMarsFist = false, isStarMessenger = false, isFlyingDragonBall = false) {
            ctx.save();

            // 火星大力拳特殊绘制：大拳头效果
            if (isMarsFist) {
                // 根据速度方向旋转画布（拳头指向飞行方向）
                const velocityAngle = Math.atan2(speedY, speedX);
                ctx.translate(x, y);
                ctx.rotate(velocityAngle);
                ctx.translate(-x, -y);

                // 拳头大小（稍微缩小一点）
                const fistSize = size * 0.8;
                
                // 绘制发光效果
                ctx.shadowColor = '#ff4500';
                ctx.shadowBlur = 15;

                // 绘制拳头形状
                ctx.beginPath();
                // 从拳头底部开始（圆形部分）
                ctx.ellipse(x, y + fistSize * 0.2, fistSize * 0.7, fistSize * 0.8, 0, 0, Math.PI * 2);
                
                // 绘制手指部分（在前方）
                // 食指
                ctx.ellipse(x + fistSize * 0.8, y - fistSize * 0.1, fistSize * 0.25, fistSize * 0.35, 0, 0, Math.PI * 2);
                // 中指（最高）
                ctx.ellipse(x + fistSize * 0.8, y - fistSize * 0.4, fistSize * 0.25, fistSize * 0.4, 0, 0, Math.PI * 2);
                // 无名指
                ctx.ellipse(x + fistSize * 0.8, y + fistSize * 0.2, fistSize * 0.25, fistSize * 0.35, 0, 0, Math.PI * 2);
                // 小指
                ctx.ellipse(x + fistSize * 0.7, y + fistSize * 0.45, fistSize * 0.2, fistSize * 0.25, 0, 0, Math.PI * 2);

                // 填充岩浆渐变
                const lavaGradient = ctx.createRadialGradient(x, y, 0, x + fistSize * 0.5, y, fistSize);
                lavaGradient.addColorStop(0, '#ffcc00');
                lavaGradient.addColorStop(0.4, '#ff6b35');
                lavaGradient.addColorStop(0.7, '#ff4500');
                lavaGradient.addColorStop(1, '#cc0000');
                ctx.fillStyle = lavaGradient;
                ctx.fill();

                // 绘制指关节高光
                ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
                ctx.beginPath();
                ctx.arc(x + fistSize * 0.9, y - fistSize * 0.4, fistSize * 0.1, 0, Math.PI * 2); // 中指关节
                ctx.arc(x + fistSize * 0.9, y - fistSize * 0.1, fistSize * 0.1, 0, Math.PI * 2); // 食指关节
                ctx.arc(x + fistSize * 0.9, y + fistSize * 0.2, fistSize * 0.1, 0, Math.PI * 2); // 无名指关节
                ctx.fill();

                // 绘制岩浆溅射小粒子
                const time = Date.now() / 100;
                ctx.fillStyle = 'rgba(255, 107, 53, 0.5)';
                for (let i = 0; i < 4; i++) {
                    const angle = (Math.PI * 2 / 4) * i + time;
                    const dist = fistSize * 0.9 + Math.sin(time + i) * 3;
                    ctx.beginPath();
                    ctx.arc(x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, 2 + Math.sin(time * 2 + i) * 2, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.restore();
                return;
            }

            if (isStarMessenger) {
                // 绘制五角星（星之使者专属）
                const starSize = size * 1.5;
                const spikes = 5;
                const outerRadius = starSize;
                const innerRadius = starSize * 0.4;

                ctx.fillStyle = color;
                ctx.strokeStyle = color;
                ctx.lineWidth = 2;
                ctx.shadowColor = color;
                ctx.shadowBlur = 15;

                ctx.beginPath();
                for (let i = 0; i < spikes * 2; i++) {
                    const radius = i % 2 === 0 ? outerRadius : innerRadius;
                    const angle = (i * Math.PI / spikes) - Math.PI / 2;
                    const px = x + Math.cos(angle) * radius;
                    const py = y + Math.sin(angle) * radius;
                    if (i === 0) {
                        ctx.moveTo(px, py);
                    } else {
                        ctx.lineTo(px, py);
                    }
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            } else if (isLaser) {
                // 绘制激光
                const laserLength = size * 3;
                const laserWidth = size * 0.4;

                // 根据速度方向旋转画布
                const velocityAngle = Math.atan2(speedY, speedX);
                ctx.translate(x, y);
                ctx.rotate(velocityAngle);
                ctx.translate(-x, -y);

                // 激光束
                ctx.strokeStyle = color;
                ctx.lineWidth = laserWidth;
                ctx.shadowColor = color;
                ctx.shadowBlur = 15;
                ctx.beginPath();
                ctx.moveTo(x - laserLength * 0.5, y);
                ctx.lineTo(x + laserLength * 0.5, y);
                ctx.stroke();

                // 激光核心（更亮）
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = laserWidth * 0.5;
                ctx.shadowColor = '#ffffff';
                ctx.shadowBlur = 20;
                ctx.beginPath();
                ctx.moveTo(x - laserLength * 0.5, y);
                ctx.lineTo(x + laserLength * 0.5, y);
                ctx.stroke();
            } else if (isRocket) {
                // 绘制大火箭弹
                const rocketLength = size * 2.5;
                const rocketWidth = size * 0.6;

                // 火箭弹尾焰颜色
                const flameColor = '#FF4500'; // 橙红色

                // 根据速度方向旋转画布
                const velocityAngle = Math.atan2(speedY, speedX);
                ctx.translate(x, y);
                ctx.rotate(velocityAngle);
                ctx.translate(-x, -y);

                // 绘制火箭弹尾焰
                ctx.fillStyle = flameColor;
                ctx.shadowColor = flameColor;
                ctx.shadowBlur = 15;
                ctx.beginPath();
                ctx.moveTo(x - rocketLength * 0.5, y);
                ctx.lineTo(x - rocketLength * 0.8, y - rocketWidth * 0.5);
                ctx.lineTo(x - rocketLength * 0.8, y + rocketWidth * 0.5);
                ctx.closePath();
                ctx.fill();

                // 绘制火箭弹主体
                ctx.fillStyle = color;
                ctx.shadowColor = color;
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.ellipse(x, y, rocketLength * 0.5, rocketWidth * 0.4, 0, 0, Math.PI * 2);
                ctx.fill();

                // 绘制火箭弹头部
                ctx.fillStyle = '#FFD700'; // 金色弹头
                ctx.beginPath();
                ctx.moveTo(x + rocketLength * 0.5, y);
                ctx.lineTo(x + rocketLength * 0.3, y - rocketWidth * 0.4);
                ctx.lineTo(x + rocketLength * 0.3, y + rocketWidth * 0.4);
                ctx.closePath();
                ctx.fill();
            } else if (isSmallRocket) {
                // 绘制小火箭弹
                const smallRocketSize = size * 0.7;

                // 根据速度方向旋转画布
                const velocityAngle = Math.atan2(speedY, speedX);
                ctx.translate(x, y);
                ctx.rotate(velocityAngle);
                ctx.translate(-x, -y);

                // 绘制小火箭弹
                ctx.fillStyle = color;
                ctx.shadowColor = color;
                ctx.shadowBlur = 8;
                ctx.beginPath();
                ctx.arc(x + smallRocketSize * 0.2, y, smallRocketSize * 0.5, 0, Math.PI * 2);
                ctx.fill();

                // 绘制小火箭弹尾焰
                ctx.fillStyle = '#FF6347';
                ctx.beginPath();
                ctx.moveTo(x - smallRocketSize * 0.3, y);
                ctx.lineTo(x - smallRocketSize * 0.7, y - smallRocketSize * 0.3);
                ctx.lineTo(x - smallRocketSize * 0.7, y + smallRocketSize * 0.3);
                ctx.closePath();
                ctx.fill();
            } else if (isGoldShield) {
                // 绘制金色小盾牌
                ctx.strokeStyle = '#FFD700';
                ctx.fillStyle = 'rgba(255, 215, 0, 0.4)';
                ctx.lineWidth = 2;
                ctx.shadowColor = '#FFD700';
                ctx.shadowBlur = 10;

                ctx.beginPath();
                ctx.roundRect(x - size * 0.5, y - size * 0.4, size, size * 0.8, 3);
                ctx.fill();
                ctx.stroke();

                // 盾牌内部装饰
                ctx.beginPath();
                ctx.arc(x, y, size * 0.2, 0, Math.PI * 2);
                ctx.stroke();
            } else if (isBoomerang) {
                // 绘制回旋镖
                const baseSize = PROJECTILE_SIZE * 1.5;
                const size = baseSize * boomerangScale; // 应用缩放因子
                ctx.strokeStyle = '#ffd700'; // 金色
                ctx.lineWidth = 3;
                ctx.shadowColor = '#ffd700';
                ctx.shadowBlur = 10;

                // 回旋镖外形（三个叶片）
                ctx.beginPath();
                for (let i = 0; i < 3; i++) {
                    const angle = (Math.PI * 2 / 3) * i - Math.PI / 2;
                    const nextAngle = (Math.PI * 2 / 3) * (i + 1) - Math.PI / 2;

                    const outerX = x + size * Math.cos(angle);
                    const outerY = y + size * Math.sin(angle);

                    const innerX = x + size * 0.4 * Math.cos(angle + Math.PI / 3);
                    const innerY = y + size * 0.4 * Math.sin(angle + Math.PI / 3);

                    if (i === 0) {
                        ctx.moveTo(outerX, outerY);
                    } else {
                        ctx.lineTo(outerX, outerY);
                    }
                    ctx.lineTo(innerX, innerY);
                    ctx.lineTo(x + size * 0.4 * Math.cos(nextAngle + Math.PI / 3),
                              y + size * 0.4 * Math.sin(nextAngle + Math.PI / 3));
                }
                ctx.closePath();
                ctx.stroke();

                // 回旋镖中心点
                ctx.fillStyle = '#ffd700';
                ctx.beginPath();
                ctx.arc(x, y, 3 * boomerangScale, 0, Math.PI * 2);
                ctx.fill();
            } else if (isSpear) {
                // 飞燕巨龙：绘制小火球/小蓝球带金色尾焰
                if (isFlyingDragonBall) {
                    // 根据速度方向旋转画布
                    const velocityAngle = Math.atan2(speedY, speedX);
                    ctx.translate(x, y);
                    ctx.rotate(velocityAngle);
                    ctx.translate(-x, -y);

                    const ballRadius = PROJECTILE_SIZE * 1.4;
                    const ballColor = spearType === 'fire' ? '#ff4444' : '#4da6ff';
                    const glowColor = spearType === 'fire' ? '#ff6600' : '#87ceeb';

                    // 绘制金色粒子尾焰（火箭尾焰效果）
                    const time = Date.now() / 50;
                    for (let i = 0; i < 6; i++) {
                        const particleOffset = (time + i * 8) % 40;
                        const particleSize = 3 - (particleOffset / 40) * 2;
                        const particleX = x - ballRadius - particleOffset;
                        const particleY = y + Math.sin(time * 0.3 + i * 0.8) * (4 - particleOffset * 0.1);

                        // 金色粒子核心
                        const gradient = ctx.createRadialGradient(particleX, particleY, 0, particleX, particleY, particleSize);
                        gradient.addColorStop(0, '#FFD700');
                        gradient.addColorStop(0.5, '#FFA500');
                        gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');

                        ctx.beginPath();
                        ctx.arc(particleX, particleY, particleSize, 0, Math.PI * 2);
                        ctx.fillStyle = gradient;
                        ctx.fill();
                    }

                    // 尾焰主体（从小到大的锥形火焰）
                    ctx.beginPath();
                    ctx.moveTo(x - ballRadius, y - ballRadius * 0.4);
                    ctx.quadraticCurveTo(x - ballRadius * 2, y, x - ballRadius, y + ballRadius * 0.4);
                    ctx.closePath();

                    const flameGradient = ctx.createLinearGradient(x - ballRadius * 2, y, x - ballRadius, y);
                    flameGradient.addColorStop(0, 'rgba(255, 200, 50, 0)');
                    flameGradient.addColorStop(0.5, 'rgba(255, 150, 0, 0.7)');
                    flameGradient.addColorStop(1, 'rgba(255, 80, 0, 0.3)');
                    ctx.fillStyle = flameGradient;
                    ctx.fill();

                    // 绘制火球主体
                    ctx.beginPath();
                    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);

                    // 火球渐变
                    const ballGradient = ctx.createRadialGradient(x - ballRadius * 0.3, y - ballRadius * 0.3, 0, x, y, ballRadius);
                    if (spearType === 'fire') {
                        ballGradient.addColorStop(0, '#ffff00');
                        ballGradient.addColorStop(0.3, '#ff6600');
                        ballGradient.addColorStop(0.7, '#ff3300');
                        ballGradient.addColorStop(1, '#cc0000');
                    } else {
                        ballGradient.addColorStop(0, '#ffffff');
                        ballGradient.addColorStop(0.3, '#99ddff');
                        ballGradient.addColorStop(0.7, '#4da6ff');
                        ballGradient.addColorStop(1, '#0066cc');
                    }
                    ctx.fillStyle = ballGradient;
                    ctx.fill();

                    // 火球发光效果
                    ctx.shadowColor = glowColor;
                    ctx.shadowBlur = 15;
                    ctx.strokeStyle = ballColor;
                    ctx.lineWidth = 2;
                    ctx.stroke();

                } else {
                    // 普通长矛绘制
                    // 根据长矛的飞行方向旋转画布,使矛尖朝向发射方向
                    const velocityAngle = Math.atan2(speedY, speedX);
                    ctx.translate(x, y);
                    ctx.rotate(velocityAngle);
                    ctx.translate(-x, -y);

                    // 绘制长矛
                    const spearLength = PROJECTILE_SIZE * 3;
                    const spearColor = spearType === 'fire' ? '#ff0000' : '#87CEEB'; // 火矛鲜红色，冰矛浅蓝色

                    // 长矛柄（金色）- 矛身向后延伸
                    ctx.lineWidth = 3;
                    ctx.strokeStyle = '#FFD700'; // 金色
                    ctx.shadowColor = '#FFD700';
                    ctx.shadowBlur = 10;
                    ctx.beginPath();
                    ctx.moveTo(x - spearLength * 0.5, y);
                    ctx.lineTo(x, y);
                    ctx.stroke();

                    // 长矛尖刺（根据类型显示颜色）- 矛尖向前延伸
                    ctx.lineWidth = 3;
                    ctx.strokeStyle = spearColor;
                    if (spearType === 'fire') {
                        ctx.shadowColor = '#ff0000';
                        ctx.shadowBlur = 15;
                    } else {
                        ctx.shadowColor = '#87CEEB';
                        ctx.shadowBlur = 15;
                    }
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x + spearLength * 0.5, y);
                    ctx.stroke();

                    // 长矛尖头（三角形）- 朝前
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(x + spearLength * 0.5, y);
                    ctx.lineTo(x + spearLength * 0.3, y - PROJECTILE_SIZE * 0.3);
                    ctx.lineTo(x + spearLength * 0.3, y + PROJECTILE_SIZE * 0.3);
                    ctx.closePath();
                    ctx.stroke();

                    // 火矛添加火焰效果
                    if (spearType === 'fire') {
                        ctx.shadowColor = '#ff0000';
                        ctx.shadowBlur = 15;
                    } else {
                        // 冰矛添加浅蓝色光晕
                        ctx.shadowColor = '#87CEEB';
                        ctx.shadowBlur = 15;
                    }
                }
            } else {
                // 绘制普通投射物
                if (arrowHeadColor) {
                    // 绘制箭头（有自定义箭头颜色）
                    const arrowLength = PROJECTILE_SIZE * 1.5;
                    const velocityAngle = Math.atan2(speedY, speedX);

                    // 根据速度方向旋转画布
                    ctx.translate(x, y);
                    ctx.rotate(velocityAngle);
                    ctx.translate(-x, -y);

                    // 箭身（玩家颜色）
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 3;
                    ctx.shadowColor = color;
                    ctx.shadowBlur = 8;
                    ctx.beginPath();
                    ctx.moveTo(x - arrowLength * 0.3, y);
                    ctx.lineTo(x + arrowLength * 0.3, y);
                    ctx.stroke();

                    // 箭头（自定义颜色）
                    ctx.strokeStyle = arrowHeadColor;
                    ctx.shadowColor = arrowHeadColor;
                    ctx.shadowBlur = 10;
                    ctx.beginPath();
                    ctx.moveTo(x + arrowLength * 0.3, y);
                    ctx.lineTo(x + arrowLength * 0.3 - PROJECTILE_SIZE * 0.4, y - PROJECTILE_SIZE * 0.3);
                    ctx.lineTo(x + arrowLength * 0.3 - PROJECTILE_SIZE * 0.4, y + PROJECTILE_SIZE * 0.3);
                    ctx.closePath();
                    ctx.stroke();
                } else {
                    // 绘制普通投射物（圆形子弹）
                    ctx.fillStyle = color;
                    ctx.beginPath();
                    ctx.arc(x, y, size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.restore();
        }

        // 绘制回复效果
        function drawHealEffect(x, y, radius, progress, color) {
            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.globalAlpha = 0.7;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.stroke();
            
            // 绘制加号
            ctx.beginPath();
            ctx.moveTo(x - 10, y);
            ctx.lineTo(x + 10, y);
            ctx.moveTo(x, y - 10);
            ctx.lineTo(x, y + 10);
            ctx.stroke();
            
            // 绘制脉冲效果
            ctx.beginPath();
            ctx.arc(x, y, radius * progress, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        // 绘制护盾
        function drawShield(x, y, color) {
            ctx.save();
            ctx.strokeStyle = '#ffeb3b';
            ctx.lineWidth = 3;
            ctx.globalAlpha = 0.8;
            
            // 绘制六边形护盾
            const shieldRadius = 35;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI / 3) * i - Math.PI / 2;
                const px = x + shieldRadius * Math.cos(angle);
                const py = y + shieldRadius * Math.sin(angle);
                if (i === 0) {
                    ctx.moveTo(px, py);
                } else {
                    ctx.lineTo(px, py);
                }
            }
            ctx.closePath();
            ctx.stroke();
            
            // 绘制内圈
            ctx.beginPath();
            ctx.arc(x, y, shieldRadius * 0.5, 0, Math.PI * 2);
            ctx.stroke();
            
            // 添加发光效果
            ctx.shadowColor = '#ffeb3b';
            ctx.shadowBlur = 15;
            ctx.stroke();
            
            ctx.restore();
        }

        // 绘制圆形气泡（超级反弹觉醒buff效果）
        function drawBubble(x, y, color) {
            ctx.save();

            const bubbleRadius = PLAYER_SIZE * 3; // 气泡半径，确保人物完全在内

            // 设置样式
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.setLineDash([5, 5]); // 虚线效果

            // 绘制外圈
            ctx.beginPath();
            ctx.arc(x, y, bubbleRadius, 0, Math.PI * 2);
            ctx.stroke();

            // 添加发光效果
            ctx.shadowColor = color;
            ctx.shadowBlur = 20;
            ctx.stroke();

            ctx.restore();
        }

        // 绘制东方龙（飞燕巨龙觉醒buff效果）
        function drawFlyingDragon(x, y, color, direction) {
            ctx.save();
            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            // 龙口位置（前方，子弹发射点）: x + direction * PLAYER_SIZE * 1.5, y
            const mouthX = x + direction * PLAYER_SIZE * 1.5;
            const mouthY = y;
            const headRadius = PLAYER_SIZE * 0.7;

            // 龙头位置（在龙口后方）
            const headX = x + direction * PLAYER_SIZE * 0.5;
            const headY = y - PLAYER_SIZE * 0.3;

            // 龙身（蜿蜒在玩家背后）
            ctx.lineWidth = 3;
            ctx.beginPath();
            // 从龙头底部开始，蜿蜒向后
            ctx.moveTo(headX, headY + headRadius);
            ctx.quadraticCurveTo(headX - direction * PLAYER_SIZE * 0.5, y + PLAYER_SIZE * 0.5, headX - direction * PLAYER_SIZE * 1.2, y + PLAYER_SIZE * 0.8);
            ctx.quadraticCurveTo(headX - direction * PLAYER_SIZE * 2, y + PLAYER_SIZE * 1.2, headX - direction * PLAYER_SIZE * 2.5, y + PLAYER_SIZE * 0.3);
            ctx.quadraticCurveTo(headX - direction * PLAYER_SIZE * 3, y - PLAYER_SIZE * 0.3, headX - direction * PLAYER_SIZE * 3.2, y - PLAYER_SIZE * 1);
            ctx.stroke();

            // 龙鬃毛（颈部鬃毛，东方龙特征）
            ctx.lineWidth = 2;
            for (let i = 0; i < 4; i++) {
                const maneOffsetX = direction * PLAYER_SIZE * (0.3 + i * 0.35);
                const maneY = y + PLAYER_SIZE * (0.2 + i * 0.15);
                ctx.beginPath();
                ctx.moveTo(headX - maneOffsetX * 0.3, maneY);
                ctx.lineTo(headX - maneOffsetX * 0.3 - direction * PLAYER_SIZE * 0.25, maneY - PLAYER_SIZE * 0.35);
                ctx.stroke();
            }

            // 龙头轮廓（椭圆形，朝向前方）
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(headX, headY, headRadius * 1.2, headRadius * 0.9, 0, 0, Math.PI * 2);
            ctx.stroke();

            // 龙口（张开的嘴）
            ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            ctx.beginPath();
            ctx.ellipse(mouthX, mouthY, headRadius * 0.4, headRadius * 0.3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = color;
            ctx.stroke();

            // 龙眼（在头部两侧）
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(headX - direction * headRadius * 0.5, headY - headRadius * 0.2, headRadius * 0.15, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(headX + direction * headRadius * 0.5, headY - headRadius * 0.2, headRadius * 0.15, 0, Math.PI * 2);
            ctx.stroke();

            // 龙角（鹿角，向上向后）
            ctx.lineWidth = 2;
            // 左角
            ctx.beginPath();
            ctx.moveTo(headX - direction * headRadius * 0.6, headY - headRadius * 0.5);
            ctx.lineTo(headX - direction * headRadius * 0.9, headY - headRadius * 1.5);
            ctx.lineTo(headX - direction * headRadius * 0.5, headY - headRadius * 1.2);
            ctx.lineTo(headX - direction * headRadius * 0.7, headY - headRadius * 2);
            ctx.stroke();

            // 右角
            ctx.beginPath();
            ctx.moveTo(headX + direction * headRadius * 0.6, headY - headRadius * 0.5);
            ctx.lineTo(headX + direction * headRadius * 0.9, headY - headRadius * 1.5);
            ctx.lineTo(headX + direction * headRadius * 0.5, headY - headRadius * 1.2);
            ctx.lineTo(headX + direction * headRadius * 0.7, headY - headRadius * 2);
            ctx.stroke();

            // 龙眉（向上扬起）
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(headX - direction * headRadius * 0.8, headY - headRadius * 0.35);
            ctx.lineTo(headX - direction * headRadius * 1.1, headY - headRadius * 0.6);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(headX + direction * headRadius * 0.8, headY - headRadius * 0.35);
            ctx.lineTo(headX + direction * headRadius * 1.1, headY - headRadius * 0.6);
            ctx.stroke();

            // 龙须（向前飘动）
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(mouthX - direction * headRadius * 0.2, mouthY - headRadius * 0.1);
            ctx.quadraticCurveTo(mouthX - direction * headRadius * 0.8, mouthY - headRadius * 0.3, mouthX - direction * headRadius * 1.2, mouthY - headRadius * 0.2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(mouthX - direction * headRadius * 0.2, mouthY + headRadius * 0.1);
            ctx.quadraticCurveTo(mouthX - direction * headRadius * 0.8, mouthY + headRadius * 0.2, mouthX - direction * headRadius * 1.3, mouthY + headRadius * 0.1);
            ctx.stroke();

            // 龙尾（蛇尾，在玩家身后）
            const tailStartX = headX - direction * PLAYER_SIZE * 3.2;
            const tailStartY = y - PLAYER_SIZE * 1;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(tailStartX, tailStartY);
            ctx.quadraticCurveTo(tailStartX - direction * PLAYER_SIZE * 1.5, tailStartY + PLAYER_SIZE * 0.5, tailStartX - direction * PLAYER_SIZE * 2, tailStartY + PLAYER_SIZE * 1.5);
            ctx.quadraticCurveTo(tailStartX - direction * PLAYER_SIZE * 2.5, tailStartY + PLAYER_SIZE * 2.2, tailStartX - direction * PLAYER_SIZE * 2.8, tailStartY + PLAYER_SIZE * 2);
            ctx.stroke();

            // 龙鳍（在背部的背鳍）
            ctx.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
                const finX = headX - direction * PLAYER_SIZE * (1.5 + i * 0.6);
                const finY = y + PLAYER_SIZE * (0.3 + i * 0.2);
                ctx.beginPath();
                ctx.moveTo(finX, finY);
                ctx.lineTo(finX - direction * PLAYER_SIZE * 0.15, finY - PLAYER_SIZE * 0.5);
                ctx.lineTo(finX + direction * PLAYER_SIZE * 0.15, finY - PLAYER_SIZE * 0.35);
                ctx.stroke();
            }

            ctx.restore();
        }

        // 绘制火焰效果（火之使者灼烧效果）
        function drawFireBurnEffect(targetPlayer, color) {
            ctx.save();
            
            const flameSize = PLAYER_SIZE * 0.4;
            const flameCount = 4;
            const flameRadius = PLAYER_SIZE * 1.2;
            const time = Date.now() * 0.003;
            
            // 绘制多个动态火焰
            for (let i = 0; i < flameCount; i++) {
                const angle = (i / flameCount) * Math.PI * 2 + time * 0.5;
                const x = targetPlayer.x + Math.cos(angle) * flameRadius * 0.6;
                const y = targetPlayer.y + Math.sin(angle) * flameRadius * 0.6 - PLAYER_SIZE * 0.3;
                
                // 火焰高度动态变化
                const flameHeight = flameSize * (0.8 + Math.sin(time * 3 + i) * 0.3);
                
                // 绘制火焰
                ctx.beginPath();
                ctx.moveTo(x, y + flameHeight * 0.3);
                ctx.quadraticCurveTo(x - flameHeight * 0.4, y, x, y - flameHeight);
                ctx.quadraticCurveTo(x + flameHeight * 0.4, y, x, y + flameHeight * 0.3);
                ctx.closePath();
                
                // 使用渐变色
                const gradient = ctx.createRadialGradient(x, y - flameHeight * 0.5, 0, x, y - flameHeight * 0.5, flameHeight);
                gradient.addColorStop(0, 'rgba(255, 255, 200, 0.9)');
                gradient.addColorStop(0.5, color);
                gradient.addColorStop(1, 'rgba(255, 100, 0, 0.3)');
                
                ctx.fillStyle = gradient;
                ctx.fill();
                
                // 火焰发光效果
                ctx.shadowColor = color;
                ctx.shadowBlur = 10;
                ctx.strokeStyle = color;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
            
            ctx.restore();
        }

        // 绘制冰晶效果（冰封战神减速效果）
        function drawIceCrystals(centerX, centerY) {
            ctx.save();
            ctx.fillStyle = 'rgba(135, 206, 235, 0.6)';
            ctx.strokeStyle = 'rgba(135, 206, 235, 0.8)';
            ctx.lineWidth = 2;

            const crystalCount = 5;
            const crystalSize = PLAYER_SIZE * 0.3;
            const radius = PLAYER_SIZE * 0.8;

            for (let i = 0; i < crystalCount; i++) {
                const angle = (i / crystalCount) * Math.PI * 2 + Date.now() * 0.002;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;

                // 绘制冰晶（菱形）
                ctx.beginPath();
                ctx.moveTo(x, y - crystalSize);
                ctx.lineTo(x + crystalSize * 0.7, y);
                ctx.lineTo(x, y + crystalSize);
                ctx.lineTo(x - crystalSize * 0.7, y);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }

            ctx.restore();
        }

        // 绘制阿弥陀佛光圈
        function drawAmitabhaCircle(circle) {
            ctx.save();
            const currentTime = Date.now();
            const elapsed = currentTime - circle.startTime;
            const progress = elapsed / circle.duration;
            const opacity = 1 - progress;

            // 绘制金色光圈
            ctx.globalAlpha = opacity * 0.4;
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
            ctx.fill();

            // 绘制光圈边框
            ctx.globalAlpha = opacity * 0.8;
            ctx.strokeStyle = '#FFD700';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
            ctx.stroke();

            // 绘制金色五角星
            ctx.globalAlpha = opacity;
            ctx.fillStyle = '#FFD700';
            ctx.strokeStyle = '#FFD700';
            ctx.lineWidth = 2;
            drawPentagram(circle.x, circle.y, circle.radius * 0.5);

            ctx.restore();
        }

        // 绘制五角星
        function drawPentagram(centerX, centerY, radius) {
            ctx.save();
            ctx.translate(centerX, centerY);

            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                const angle = (i * 4 * Math.PI / 180) - Math.PI / 2;
                const x = radius * Math.cos(angle);
                const y = radius * Math.sin(angle);

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.closePath();
            ctx.stroke();

            ctx.restore();
        }

        // 绘制激光剑
        function drawLaserSword(x, y, color, currentAngle, range = 3, isGolden = false) {
            ctx.save();

            // 激光剑长度（手部长度的指定倍数）
            const swordLength = PLAYER_SIZE * range;

            // 如果是金色激光剑，使用金色
            const swordColor = isGolden ? '#ffd700' : color;

            // 绘制剑柄
            const handleLength = PLAYER_SIZE * 0.6;
            const handleEndX = x + handleLength * Math.cos(currentAngle);
            const handleEndY = y + handleLength * Math.sin(currentAngle);

            // 剑柄主体
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(handleEndX, handleEndY);
            ctx.strokeStyle = '#2c2c2c';
            ctx.lineWidth = 7;
            ctx.lineCap = 'round';
            ctx.stroke();

            // 剑柄装饰线
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(handleEndX, handleEndY);
            ctx.strokeStyle = '#4a4a4a';
            ctx.lineWidth = 4;
            ctx.stroke();

            // 剑柄末端装饰
            const handleRadius = 6;
            ctx.beginPath();
            ctx.arc(handleEndX, handleEndY, handleRadius, 0, Math.PI * 2);
            ctx.fillStyle = '#3a3a3a';
            ctx.fill();
            ctx.strokeStyle = '#5a5a5a';
            ctx.lineWidth = 2;
            ctx.stroke();

            // 剑柄握把纹理
            ctx.strokeStyle = '#1a1a1a';
            ctx.lineWidth = 1;
            for (let i = 0; i < 3; i++) {
                const gripX = x + (handleLength * 0.2 + handleLength * 0.2 * i) * Math.cos(currentAngle);
                const gripY = y + (handleLength * 0.2 + handleLength * 0.2 * i) * Math.sin(currentAngle);

                ctx.beginPath();
                ctx.moveTo(gripX - 3 * Math.sin(currentAngle), gripY + 3 * Math.cos(currentAngle));
                ctx.lineTo(gripX + 3 * Math.sin(currentAngle), gripY - 3 * Math.cos(currentAngle));
                ctx.stroke();
            }

            // 绘制护手（剑柄和剑身连接处）
            const guardStartRatio = 0.6;
            const guardStartX = x + (handleLength * guardStartRatio) * Math.cos(currentAngle);
            const guardStartY = y + (handleLength * guardStartRatio) * Math.sin(currentAngle);

            ctx.beginPath();
            ctx.arc(guardStartX, guardStartY, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#ff6b6b';
            ctx.fill();
            ctx.shadowColor = '#ff6b6b';
            ctx.shadowBlur = 10;
            ctx.stroke();
            ctx.shadowBlur = 0;

            // 绘制剑身（激光效果）
            const bladeStartRatio = 0.65;
            const bladeStartX = x + (swordLength * bladeStartRatio) * Math.cos(currentAngle);
            const bladeStartY = y + (swordLength * bladeStartRatio) * Math.sin(currentAngle);

            const bladeEndX = x + swordLength * Math.cos(currentAngle);
            const bladeEndY = y + swordLength * Math.sin(currentAngle);

            // 创建剑身渐变
            const bladeGradient = ctx.createLinearGradient(bladeStartX, bladeStartY, bladeEndX, bladeEndY);
            bladeGradient.addColorStop(0, swordColor + 'cc');
            bladeGradient.addColorStop(0.3, '#ffffff');
            bladeGradient.addColorStop(0.7, swordColor);
            bladeGradient.addColorStop(1, swordColor + '88');

            ctx.beginPath();
            ctx.moveTo(bladeStartX, bladeStartY);
            ctx.lineTo(bladeEndX, bladeEndY);
            ctx.strokeStyle = bladeGradient;
            ctx.lineWidth = 7;
            ctx.lineCap = 'round';
            ctx.shadowColor = swordColor;
            ctx.shadowBlur = 25;
            ctx.stroke();

            // 绘制剑身核心（更亮的光线）
            const coreGradient = ctx.createLinearGradient(bladeStartX, bladeStartY, bladeEndX, bladeEndY);
            coreGradient.addColorStop(0, swordColor + '66');
            coreGradient.addColorStop(0.4, '#ffffff');
            coreGradient.addColorStop(1, swordColor);

            ctx.beginPath();
            ctx.moveTo(bladeStartX, bladeStartY);
            ctx.lineTo(bladeEndX, bladeEndY);
            ctx.strokeStyle = coreGradient;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 15;
            ctx.stroke();

            // 绘制剑尖发光
            ctx.beginPath();
            ctx.arc(bladeEndX, bladeEndY, 10, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = swordColor;
            ctx.shadowBlur = 30;
            ctx.fill();

            // 绘制剑尖外光环（脉冲效果）
            ctx.beginPath();
            ctx.arc(bladeEndX, bladeEndY, 20, 0, Math.PI * 2);
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.globalAlpha = 0.5;
            ctx.shadowColor = color;
            ctx.shadowBlur = 20;
            ctx.stroke();

            // 绘制剑身周围的光晕
            const glowGradient = ctx.createLinearGradient(bladeStartX, bladeStartY, bladeEndX, bladeEndY);
            glowGradient.addColorStop(0, color + '00');
            glowGradient.addColorStop(0.5, color + '33');
            glowGradient.addColorStop(1, color + '00');

            ctx.beginPath();
            ctx.moveTo(bladeStartX, bladeStartY);
            ctx.lineTo(bladeEndX, bladeEndY);
            ctx.strokeStyle = glowGradient;
            ctx.lineWidth = 15;
            ctx.lineCap = 'round';
            ctx.globalAlpha = 0.3;
            ctx.shadowColor = color;
            ctx.shadowBlur = 25;
            ctx.stroke();

            ctx.restore();
        }

        // 绘制游戏
        function drawGame() {
            // 清除画布
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // 绘制渐变背景（狂暴模式下改变背景颜色）
            let gradient;
            if (gameState.frenzyModeActive) {
                gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
                gradient.addColorStop(0, '#2a1a1a');
                gradient.addColorStop(1, '#1a1a2e');
            } else {
                gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
                gradient.addColorStop(0, '#1a1a2e');
                gradient.addColorStop(1, '#16213e');
            }
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // 绘制网格
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            const gridSize = 50;
            
            for (let x = 0; x < canvas.width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
                ctx.stroke();
            }
            
            for (let y = 0; y < canvas.height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
                ctx.stroke();
            }
            
            // 绘制中心线
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(canvas.width / 2, 0);
            ctx.lineTo(canvas.width / 2, canvas.height);
            ctx.stroke();
            ctx.setLineDash([]);
            
            // 绘制玩家
            if (gameState.player1.isAlive) {
                // 绘制金色翅膀（保底机制激活时）
                if (gameState.player1.buffData.safetyMechanismActive) {
                    const currentTime = Date.now();
                    const elapsed = currentTime - gameState.player1.buffData.safetyMechanismStartTime;
                    const duration = gameState.player1.buffData.safetyMechanismDuration || 3000;
                    if (elapsed < duration) {
                        drawGoldenWings(gameState.player1.x, gameState.player1.y, gameState.player1.direction, 1);
                    } else {
                        gameState.player1.buffData.safetyMechanismActive = false;
                        gameState.player1.buffData.safetyMechanismLastTrigger = currentTime;
                    }
                }

                drawStickman(gameState.player1.x, gameState.player1.y,
                           gameState.player1.color, gameState.player1.direction,
                           gameState.player1.buff);
            }

            if (gameState.player2.isAlive) {
                // 绘制金色翅膀（保底机制激活时）
                if (gameState.player2.buffData.safetyMechanismActive) {
                    const currentTime = Date.now();
                    const elapsed = currentTime - gameState.player2.buffData.safetyMechanismStartTime;
                    const duration = gameState.player2.buffData.safetyMechanismDuration || 3000;
                    if (elapsed < duration) {
                        drawGoldenWings(gameState.player2.x, gameState.player2.y, gameState.player2.direction, 1);
                    } else {
                        gameState.player2.buffData.safetyMechanismActive = false;
                        gameState.player2.buffData.safetyMechanismLastTrigger = currentTime;
                    }
                }

                drawStickman(gameState.player2.x, gameState.player2.y,
                           gameState.player2.color, gameState.player2.direction,
                           gameState.player2.buff);
            }

            // 绘制护盾
            if (gameState.player1.isAlive && gameState.player1.shield) {
                drawShield(gameState.player1.x, gameState.player1.y, gameState.player1.color);
            }

            if (gameState.player2.isAlive && gameState.player2.shield) {
                drawShield(gameState.player2.x, gameState.player2.y, gameState.player2.color);
            }

            // 绘制圆形气泡（超级反弹觉醒buff效果）
            if (gameState.player1.isAlive && gameState.player1.buffData.hasBubbleShield) {
                drawBubble(gameState.player1.x, gameState.player1.y, gameState.player1.color);
            }

            if (gameState.player2.isAlive && gameState.player2.buffData.hasBubbleShield) {
                drawBubble(gameState.player2.x, gameState.player2.y, gameState.player2.color);
            }

            // 绘制激光剑（暗影杀手）
            if (gameState.player1.isAlive && gameState.player1.laserSwordActive) {
                const currentTime = Date.now();
                const elapsedTime = currentTime - gameState.player1.laserSwordStartTime;
                const attackDuration = 500; // 激光剑攻击持续500ms
                const progress = Math.min(elapsedTime / attackDuration, 1);

                const range1 = gameState.player1.buffData.laserSwordRange || 3;
                const isGoldenSword1 = gameState.player1.buffData.goldenSword || false;
                const isSpinningTop1 = gameState.player1.buffData.spinningTop || false;

                if (isSpinningTop1) {
                    // 旋转陀螺模式：激光剑旋转一圈
                    const swordRadius = PLAYER_SIZE * range1;
                    ctx.save();

                    // 计算旋转角度（0到2π，根据进度旋转一圈）
                    const rotationAngle = progress * Math.PI * 2;

                    // 根据玩家朝向调整基础角度
                    const baseAngle = gameState.player1.direction === 1 ? 0 : Math.PI;
                    const currentRotation = baseAngle + rotationAngle;

                    // 绘制旋转的激光剑
                    const swordColor = isGoldenSword1 ? '#ffd700' : gameState.player1.color;

                    // 简化的激光剑绘制
                    const swordLength = swordRadius;
                    const endX = gameState.player1.x + swordLength * Math.cos(currentRotation);
                    const endY = gameState.player1.y + swordLength * Math.sin(currentRotation);

                    // 绘制剑身
                    ctx.beginPath();
                    ctx.moveTo(gameState.player1.x, gameState.player1.y);
                    ctx.lineTo(endX, endY);
                    ctx.strokeStyle = swordColor;
                    ctx.lineWidth = 6;
                    ctx.lineCap = 'round';
                    ctx.shadowColor = swordColor;
                    ctx.shadowBlur = 25;
                    ctx.stroke();

                    // 绘制剑身核心（更亮的光线）
                    ctx.beginPath();
                    ctx.moveTo(gameState.player1.x, gameState.player1.y);
                    ctx.lineTo(endX, endY);
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 3;
                    ctx.lineCap = 'round';
                    ctx.shadowColor = '#ffffff';
                    ctx.shadowBlur = 15;
                    ctx.stroke();

                    ctx.restore();
                } else {
                    // 普通模式：计算激光剑角度：在攻击范围内摆动（上60°到下60°，总共120°）
                    const startAngle = -60 * Math.PI / 180;
                    const endAngle = 60 * Math.PI / 180;
                    const swingAngle = startAngle + (endAngle - startAngle) * progress;

                    // 根据玩家朝向调整角度
                    const baseAngle = gameState.player1.direction === 1 ? 0 : Math.PI;
                    const currentAngle = baseAngle + swingAngle;

                    drawLaserSword(gameState.player1.x, gameState.player1.y, gameState.player1.color, currentAngle, range1, isGoldenSword1);
                }
            }

            if (gameState.player2.isAlive && gameState.player2.laserSwordActive) {
                const currentTime = Date.now();
                const elapsedTime = currentTime - gameState.player2.laserSwordStartTime;
                const attackDuration = 500; // 激光剑攻击持续500ms
                const progress = Math.min(elapsedTime / attackDuration, 1);

                const range2 = gameState.player2.buffData.laserSwordRange || 3;
                const isGoldenSword2 = gameState.player2.buffData.goldenSword || false;
                const isSpinningTop2 = gameState.player2.buffData.spinningTop || false;

                if (isSpinningTop2) {
                    // 旋转陀螺模式：激光剑旋转一圈
                    const swordRadius = PLAYER_SIZE * range2;
                    ctx.save();

                    // 计算旋转角度（0到2π，根据进度旋转一圈）
                    const rotationAngle = progress * Math.PI * 2;

                    // 根据玩家朝向调整基础角度
                    const baseAngle = gameState.player2.direction === 1 ? 0 : Math.PI;
                    const currentRotation = baseAngle + rotationAngle;

                    // 绘制旋转的激光剑
                    const swordColor = isGoldenSword2 ? '#ffd700' : gameState.player2.color;

                    // 简化的激光剑绘制
                    const swordLength = swordRadius;
                    const endX = gameState.player2.x + swordLength * Math.cos(currentRotation);
                    const endY = gameState.player2.y + swordLength * Math.sin(currentRotation);

                    // 绘制剑身
                    ctx.beginPath();
                    ctx.moveTo(gameState.player2.x, gameState.player2.y);
                    ctx.lineTo(endX, endY);
                    ctx.strokeStyle = swordColor;
                    ctx.lineWidth = 6;
                    ctx.lineCap = 'round';
                    ctx.shadowColor = swordColor;
                    ctx.shadowBlur = 25;
                    ctx.stroke();

                    // 绘制剑身核心（更亮的光线）
                    ctx.beginPath();
                    ctx.moveTo(gameState.player2.x, gameState.player2.y);
                    ctx.lineTo(endX, endY);
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 3;
                    ctx.lineCap = 'round';
                    ctx.shadowColor = '#ffffff';
                    ctx.shadowBlur = 15;
                    ctx.stroke();

                    ctx.restore();
                } else {
                    // 普通模式：计算激光剑角度：在攻击范围内摆动（上60°到下60°，总共120°）
                    const startAngle = -60 * Math.PI / 180;
                    const endAngle = 60 * Math.PI / 180;
                    const swingAngle = startAngle + (endAngle - startAngle) * progress;

                    // 根据玩家朝向调整角度
                    const baseAngle = gameState.player2.direction === 1 ? 0 : Math.PI;
                    const currentAngle = baseAngle + swingAngle;

                    drawLaserSword(gameState.player2.x, gameState.player2.y, gameState.player2.color, currentAngle, range2, isGoldenSword2);
                }
            }

            // 绘制投射物
            gameState.projectiles.forEach(projectile => {
                // 获取回旋镖的缩放因子（超强回旋镖为1.5倍）
                let boomerangScale = 1;
                if (projectile.isBoomerang && projectile.owner === 'player1') {
                    boomerangScale = gameState.player1.buffData.boomerangScale || 1;
                } else if (projectile.isBoomerang && projectile.owner === 'player2') {
                    boomerangScale = gameState.player2.buffData.boomerangScale || 1;
                }
                drawProjectile(projectile.x, projectile.y, projectile.color, projectile.isBoomerang, projectile.isSpear, projectile.spearType, projectile.speedX || 1, projectile.speedY || 0, projectile.isGoldShield || false, projectile.size || PROJECTILE_SIZE, projectile.isRocket || false, projectile.isSmallRocket || false, projectile.arrowHeadColor || null, projectile.isLaser || false, boomerangScale, projectile.isMarsFist || false, projectile.isStarMessenger || false, projectile.isFlyingDragonBall || false);
            });
            
            // 绘制投掷炸弹
            gameState.thrownBombs.forEach(bomb => {
                ctx.save();
                // 绘制炸弹本体
                ctx.fillStyle = bomb.color;
                ctx.strokeStyle = bomb.color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(bomb.x, bomb.y, 12, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                
                // 绘制炸弹引线
                ctx.beginPath();
                ctx.moveTo(bomb.x, bomb.y - 12);
                ctx.lineTo(bomb.x, bomb.y - 20);
                ctx.stroke();
                
                // 绘制火花效果
                const sparkOffset = Math.sin(Date.now() / 50) * 3;
                ctx.fillStyle = '#ff6600';
                ctx.beginPath();
                ctx.arc(bomb.x, bomb.y - 22 + sparkOffset, 3, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.restore();
            });
            
            // 绘制定时炸弹
            gameState.placedBombs.forEach(bomb => {
                const timeElapsed = Date.now() - bomb.startTime;
                const remainingTime = Math.max(0, bomb.countdown - timeElapsed);
                const remainingSeconds = (remainingTime / 1000).toFixed(1);
                
                ctx.save();
                // 绘制炸弹本体
                ctx.fillStyle = bomb.color;
                ctx.strokeStyle = bomb.color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(bomb.x, bomb.y, 18, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                
                // 绘制炸弹引线
                ctx.beginPath();
                ctx.moveTo(bomb.x, bomb.y - 18);
                ctx.lineTo(bomb.x, bomb.y - 28);
                ctx.stroke();
                
                // 绘制倒计时文本
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 14px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(remainingSeconds, bomb.x, bomb.y + 2);
                
                // 绘制闪烁警告效果（当剩余时间小于1秒时）
                if (remainingTime < 1000) {
                    const flash = Math.sin(Date.now() / 100) * 0.5 + 0.5;
                    ctx.globalAlpha = flash;
                    ctx.fillStyle = '#ff0000';
                    ctx.beginPath();
                    ctx.arc(bomb.x, bomb.y, 22, 0, Math.PI * 2);
                    ctx.stroke();
                }
                
                ctx.restore();
            });

            // 绘制爆炸效果
            gameState.explosionEffects.forEach(explosion => {
                const currentTime = Date.now();
                const elapsedTime = currentTime - explosion.startTime;
                const progress = Math.min(elapsedTime / explosion.duration, 1);

                const currentRadius = explosion.maxRadius * progress;
                const alpha = 1 - progress;

                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.fillStyle = explosion.color;
                ctx.beginPath();
                ctx.arc(explosion.x, explosion.y, currentRadius, 0, Math.PI * 2);
                ctx.fill();

                // 添加爆炸光晕
                ctx.strokeStyle = explosion.color;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(explosion.x, explosion.y, currentRadius * 0.8, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            });

            // 绘制火焰效果（火之使者灼烧效果）
            const currentTime = Date.now();
            gameState.fireBurnEffects = gameState.fireBurnEffects.filter(effect => {
                const isActive = currentTime - effect.startTime < effect.duration;
                if (isActive) {
                    const targetPlayer = effect.targetPlayerId === 'player1' ? gameState.player1 : gameState.player2;
                    if (targetPlayer.isAlive) {
                        drawFireBurnEffect(targetPlayer, effect.attackerColor);
                    }
                }
                return isActive;
            });

            // 绘制冰晶效果（冰封战神减速效果）
            if (gameState.player1.isAlive && gameState.player1.slowEffects.length > 0) {
                drawIceCrystals(gameState.player1.x, gameState.player1.y + PLAYER_SIZE * 1.5);
            }
            if (gameState.player2.isAlive && gameState.player2.slowEffects.length > 0) {
                drawIceCrystals(gameState.player2.x, gameState.player2.y + PLAYER_SIZE * 1.5);
            }

            // 绘制阿弥陀佛光圈效果
            gameState.amitabhaCircles.forEach(circle => {
                drawAmitabhaCircle(circle);
            });

            // 绘制铁拳宗师特效
            gameState.ironFistEffects.forEach(effect => {
                drawIronFistEffect(effect);
            });

            // 绘制回复特效
            const drawTime = Date.now();
            gameState.healEffects.forEach(effect => {
                const elapsed = drawTime - effect.startTime;
                const progress = elapsed / effect.duration;
                if (progress < 1) {
                    drawHealEffect(effect.x, effect.y, effect.radius, progress, effect.color);
                }
            });

            // 绘制速度粒子特效
            const currentDrawTime = Date.now();
            gameState.speedParticles = gameState.speedParticles.filter(particle => {
                const isActive = currentDrawTime - particle.startTime < particle.duration;
                if (isActive) {
                    drawSpeedParticle(particle);
                }
                return isActive;
            });

            // 绘制浮动数字
            drawFloatingNumbers();

        }

        // 绘制速度粒子特效
        function drawSpeedParticle(particle) {
            const currentTime = Date.now();
            const elapsed = currentTime - particle.startTime;
            const progress = elapsed / particle.duration;
            
            // 粒子向玩家后方移动
            const particleX = particle.x + particle.vx * progress;
            const particleY = particle.y + particle.vy * progress;
            
            // 粒子大小和透明度随时间减小
            const size = particle.size * (1 - progress * 0.5);
            const alpha = (1 - progress) * 0.8;
            
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = particle.color;
            ctx.shadowColor = particle.color;
            ctx.shadowBlur = 10;
            
            // 绘制圆形粒子
            ctx.beginPath();
            ctx.arc(particleX, particleY, size, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
        }

        // 显示消息（默认2秒，可自定义时间）
        function showMessage(message, color, duration = 2000) {
            messageElement.textContent = message;
            messageElement.style.color = color;
            messageElement.style.borderColor = color;
            messageElement.style.display = 'block';
            
            setTimeout(() => {
                messageElement.style.display = 'none';
            }, duration);
        }

        // 显示浮动数字
        function showFloatingNumber(x, y, text, color, position = 'center', isCrit = false) {
            gameState.floatingNumbers.push({
                x: x,
                y: y,
                text: text,
                color: color,
                startTime: Date.now(),
                duration: 1000, // 动画持续1秒
                position: position, // 'left', 'right', 'center', 'top', 'bottom'
                isCrit: isCrit // 是否暴击
            });
        }

        // 绘制浮动数字
        function drawFloatingNumbers() {
            const currentTime = Date.now();
            
            // 从后往前遍历，方便删除过期元素
            for (let i = gameState.floatingNumbers.length - 1; i >= 0; i--) {
                const fn = gameState.floatingNumbers[i];
                const elapsed = currentTime - fn.startTime;
                
                if (elapsed >= fn.duration) {
                    gameState.floatingNumbers.splice(i, 1);
                    continue;
                }
                
                // 计算动画进度 (0-1)
                const progress = elapsed / fn.duration;
                
                // 淡入淡出效果
                let alpha;
                if (progress < 0.2) {
                    // 前0.2秒淡入
                    alpha = progress / 0.2;
                } else if (progress > 0.8) {
                    // 后0.2秒淡出
                    alpha = (1 - progress) / 0.2;
                } else {
                    alpha = 1;
                }
                
                // 向上浮动效果
                const floatY = fn.y - progress * 50;
                
                // 根据位置调整坐标
                let offsetX = 0;
                let offsetY = 0;
                if (fn.position === 'left') {
                    offsetX = -40;
                } else if (fn.position === 'right') {
                    offsetX = 40;
                } else if (fn.position === 'top') {
                    offsetX = 0;
                } else if (fn.position === 'bottom') {
                    offsetX = 0;
                    offsetY = 40; // 底部位置，向下偏移
                }
                
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.font = fn.isCrit ? 'bold 32px Arial' : 'bold 24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = fn.isCrit ? '#FFA500' : fn.color;
                ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
                ctx.shadowBlur = 3;
                ctx.shadowOffsetX = 1;
                ctx.shadowOffsetY = 1;
                
                ctx.fillText(fn.text, fn.x + offsetX, floatY + offsetY);
                ctx.restore();
            }
        }
