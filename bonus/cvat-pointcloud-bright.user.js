// ==UserScript==
// @name         CVAT 3D point cloud brightness
// @description  Làm sáng point cloud trong Perspective, Top, Side và Front mà không đổi dữ liệu nhãn.
// @match        http://localhost:8080/tasks/*/jobs/*
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    // CVAT 2.81: bốn viewport WebGL cùng dùng canvas bên trong các container này.
    // Đổi 2.5 thành 1 để tắt hiệu ứng, hoặc giảm xuống 1.5 nếu box bị chói.
    const brightness = 2.5;
    const style = document.createElement('style');
    style.id = 'd14-pointcloud-brightness';
    style.textContent = `
        .cvat-canvas3d-perspective canvas,
        .cvat-canvas3d-topview canvas,
        .cvat-canvas3d-sideview canvas,
        .cvat-canvas3d-frontview canvas {
            filter: brightness(${brightness});
        }
    `;
    document.head.appendChild(style);
})();
