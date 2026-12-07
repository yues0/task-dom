/**
 * 1. Вставка элементов в body
 */
export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        // Создаем элемент с указанным тегом
        const element = document.createElement(tag);
        // Добавляем текстовое содержимое
        element.textContent = content;
        // Вставляем в body
        document.body.append(element);
    }
}

/**
 * 2. Создание вложенного дерева DIV
 */
export function generateTree(childrenCount, level) {
    // Вспомогательная рекурсивная функция для создания уровня
    function createLevel(currentLevel) {
        const container = document.createElement('div');
        // Добавляем класс item_n, где n - глубина
        container.className = `item_${currentLevel}`;

        // Если достигли максимальной глубины, дальше не идем
        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                container.append(createLevel(currentLevel + 1));
            }
        }
        return container;
    }

    // Начинаем с первого уровня (глубина 1)
    return createLevel(1);
}

/**
 * 3. Замена узлов item_2 на SECTION
 */
export function replaceNodes() {
    // Создаем дерево с вложенностью 3 и 2 элементами в каждом узле
    const tree = generateTree(2, 3);

    // Находим все элементы второго уровня внутри нашего дерева
    const nodesToReplace = tree.querySelectorAll('.item_2');

    // Проходим по каждому найденному узлу
    nodesToReplace.forEach((node) => {
        // Создаем новый тег SECTION
        const section = document.createElement('section');

        // Переносим класс из старого узла в новый
        section.className = node.className;

        // Переносим всё содержимое (дочерние элементы) из старого узла в новый
        while (node.firstChild) {
            section.append(node.firstChild);
        }

        // Заменяем старый узел на новый в дереве
        node.replaceWith(section);
    });

    return tree;
}
