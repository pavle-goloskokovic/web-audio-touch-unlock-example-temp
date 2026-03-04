/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, {
/******/ 				configurable: false,
/******/ 				enumerable: true,
/******/ 				get: getter
/******/ 			});
/******/ 		}
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 1);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return r; });
var n=["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup","click","keydown"],t={capture:!0,passive:!0};function e(n){return!!n&&typeof n.resume=="function"&&typeof n.createBufferSource=="function"&&typeof n.state=="string"}function o(n){var t=n.createBufferSource();t.buffer=n.createBuffer(1,1,22050),t.connect(n.destination),t.onended=function(){t.disconnect()},typeof t.start=="function"?t.start(0):typeof t.noteOn=="function"&&t.noteOn(0)}function r(r){return new Promise(function(u,i){if(!r||!e(r)){i(new Error("webAudioUnlock: invalid AudioContext"));return}if(r.state==="running"){u(!1);return}var c=function e(e){var o=e+"EventListener";for(var r=0;r<n.length;r++)document[o](n[r],a,t)},f=!1,a=function n(){f||(f=!0,o(r),r.resume().then(function(){if(r.state==="running"){c("remove"),u(!0);return}f=!1}).catch(function(){f=!1}))};c("add")})}

/***/ }),
/* 1 */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

Object.defineProperty(exports, "__esModule", { value: true });
var web_audio_touch_unlock_1 = __webpack_require__(2);
var ui_1 = __webpack_require__(3);
var AudioContext = window.AudioContext || window.webkitAudioContext;
if (!AudioContext) {
    ui_1.printError('Seems like Web Audio API is not supported here :(');
}
else {
    var loaded_1 = false;
    var locked_1 = true;
    var userUnlocked_1 = false;
    var errored_1 = false;
    var context_1 = new AudioContext();
    web_audio_touch_unlock_1.default(context_1).then(function (unlocked) {
        if (errored_1) {
            return;
        }
        locked_1 = false;
        userUnlocked_1 = unlocked;
        if (userUnlocked_1) {
            if (loaded_1) {
                ui_1.setMessage('message', 'there');
                ui_1.setMessage('status', 'playing');
            }
            else {
                ui_1.setMessage('message', 'abit');
            }
        }
        else {
            ui_1.setMessage('message', 'fine');
        }
    }, function (reason) {
        errored_1 = true;
        ui_1.printError(reason);
    });
    var request_1 = new XMLHttpRequest();
    request_1.open('GET', 'assets/audio/3667624464.mp3', true);
    request_1.responseType = 'arraybuffer';
    request_1.onload = function () {
        if (errored_1) {
            return;
        }
        ui_1.setMessage('status', 'decoding');
        context_1.decodeAudioData(request_1.response, function (buffer) {
            if (errored_1) {
                return;
            }
            var source = context_1.createBufferSource();
            source.buffer = buffer;
            source.connect(context_1.destination);
            source.start();
            loaded_1 = true;
            if (locked_1) {
                ui_1.setMessage('status', 'waiting');
            }
            else {
                if (userUnlocked_1) {
                    ui_1.setMessage('message', 'there');
                }
                ui_1.setMessage('status', 'playing');
            }
        }, function (e) {
            errored_1 = true;
            ui_1.printError(e);
        });
    };
    request_1.send();
    window.onblur = function () {
        if (!locked_1) {
            context_1.suspend();
        }
    };
    window.onfocus = function () {
        if (!locked_1) {
            context_1.resume();
        }
    };
}


/***/ }),
/* 2 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0_web_audio_unlock__ = __webpack_require__(0);
/* harmony reexport (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return __WEBPACK_IMPORTED_MODULE_0_web_audio_unlock__["a"]; });
/* empty harmony namespace reexport */




/***/ }),
/* 3 */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

Object.defineProperty(exports, "__esModule", { value: true });
var positionFooter = function () {
    var pre = document.getElementsByTagName('pre')[0];
    var footer = document.getElementsByTagName('footer')[0];
    footer.style.bottom = Math.min(window.innerHeight - pre.offsetHeight, 0) + 'px';
};
exports.hideFooter = function () {
    var footer = document.getElementsByTagName('footer')[0];
    footer.style.display = 'none';
};
exports.setMessage = function (id, key) {
    var messages = {
        tap: "Tap anywhere to unlock...",
        loading: "Loading audio...",
        there: "There you go!",
        playing: "Playing sweet, sweet music!",
        abit: "Just a bit more...",
        fine: "You're fine here,\ntry it on an iOS device.",
        decoding: "Decoding audio...",
        waiting: "Waiting for touch unlock..."
    };
    var element = document.getElementById(id);
    element.textContent = messages[key];
    positionFooter();
};
exports.setMessage('message', 'tap');
exports.setMessage('status', 'loading');
var resizeErrors = function () {
    var row = document.getElementById('row');
    var errors = document.getElementsByClassName('error-message');
    for (var i = 0; i < errors.length; i++) {
        errors[i].style.width = (row.offsetWidth * 0.7) + 'px';
    }
};
exports.printError = function (error) {
    var message = document.getElementById('message');
    message.innerHTML = "<span class=\"error\">ERROR!</span><br><br><span class=\"error-message\">" + error + "</span>";
    var status = document.getElementById('status');
    status.innerHTML = "<span class=\"error-message\">Seems like this approach can't be used with current implementation of Web Audio API. We're sorry about that, however you can open an issue <a href=\"https://github.com/pavle-goloskokovic/web-audio-touch-unlock/issues\">here</a> and we'll try to sort it out.</span>";
    resizeErrors();
    exports.hideFooter();
};
window.onload = window.onresize = function (e) {
    var row = document.getElementById('row');
    var scale = 1;
    if (window.innerWidth <= 450) {
        var margin = 8;
        scale = window.innerWidth / (row.offsetWidth + 2 * margin);
    }
    document.body.style.fontSize = scale + "em";
    resizeErrors();
    positionFooter();
};


/***/ })
/******/ ]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAgYjNkMDg3YTJlZGI5NTMzZjMzNzYiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL3dlYi1hdWRpby11bmxvY2svZGlzdC9pbmRleC5taW4ubWpzIiwid2VicGFjazovLy8uL3NyYy9pbmRleC50cyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvd2ViLWF1ZGlvLXRvdWNoLXVubG9jay9kaXN0L2luZGV4Lm1qcyIsIndlYnBhY2s6Ly8vLi9zcmMvdWkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFLO0FBQ0w7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxtQ0FBMkIsMEJBQTBCLEVBQUU7QUFDdkQseUNBQWlDLGVBQWU7QUFDaEQ7QUFDQTtBQUNBOztBQUVBO0FBQ0EsOERBQXNELCtEQUErRDs7QUFFckg7QUFDQTs7QUFFQTtBQUNBOzs7Ozs7OztBQzdEQTtBQUFBLHFHQUFxRyx1QkFBdUIsY0FBYywwR0FBMEcsY0FBYyw2QkFBNkIsaUZBQWlGLGVBQWUsZ0ZBQWdGLGNBQWMsaUNBQWlDLGNBQWMscURBQXFELE9BQU8sd0JBQXdCLE1BQU0sT0FBTyxvQkFBb0Isd0JBQXdCLFlBQVksV0FBVywwQkFBMEIscUJBQXFCLHlDQUF5Qyx3QkFBd0Isa0JBQWtCLE9BQU8sS0FBSyxtQkFBbUIsS0FBSyxJQUFJLFNBQVMsRTs7Ozs7Ozs7O0FDQW4yQixzREFBeUQ7QUFDekQsa0NBQThDO0FBRTlDLElBQUksWUFBWSxHQUFTLE1BQU8sQ0FBQyxZQUFZLElBQVUsTUFBTyxDQUFDLGtCQUFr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QWdCLFFBQVEsQ0FBQyxjQUFjLENBQUMsUUFBUSxDQUFDLENBQUM7SUFDNUQsTUFBTSxDQUFDLFNBQVMsR0FBRyx3U0FBb1MsQ0FBQztJQUV4VCxZQUFZLEVBQUUsQ0FBQztJQUVmLGtCQUFVLEVBQUUsQ0FBQztBQUNqQixDQUFDLENBQUM7QUFFRixNQUFNLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQyxRQUFRLEdBQUcsVUFBQyxDQUFRO0lBRXZDLElBQUksR0FBRyxHQUFnQixRQUFRLENBQUMsY0FBYyxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBQ3RELElBQUksS0FBSyxHQUFHLENBQUMsQ0FBQztJQUVkLEVBQUUsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxVQUFVLElBQUksR0FBRyxDQUFDLENBQzdCLENBQUM7UUFDRyxJQUFJLE1BQU0sR0FBRyxDQUFDLENBQUM7UUFDZixLQUFLLEdBQUcsTUFBTSxDQUFDLFVBQVUsR0FBRyxDQUFDLEdBQUcsQ0FBQyxXQUFXLEdBQUcsQ0FBQyxHQUFDLE1BQU0sQ0FBQyxDQUFDO0lBQzdELENBQUM7SUFFRCxRQUFRLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxRQUFRLEdBQU0sS0FBSyxPQUFJLENBQUM7SUFFNUMsWUFBWSxFQUFFLENBQUM7SUFFZixjQUFjLEVBQUUsQ0FBQztBQUNyQixDQUFDLENBQUMiLCJmaWxlIjoid2ViLWF1ZGlvLXRvdWNoLXVubG9jay1leGFtcGxlLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7XG4gXHRcdFx0XHRjb25maWd1cmFibGU6IGZhbHNlLFxuIFx0XHRcdFx0ZW51bWVyYWJsZTogdHJ1ZSxcbiBcdFx0XHRcdGdldDogZ2V0dGVyXG4gXHRcdFx0fSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMSk7XG5cblxuXG4vLyBXRUJQQUNLIEZPT1RFUiAvL1xuLy8gd2VicGFjay9ib290c3RyYXAgYjNkMDg3YTJlZGI5NTMzZjMzNzYiLCJ2YXIgbj1bXCJwb2ludGVyZG93blwiLFwicG9pbnRlcnVwXCIsXCJ0b3VjaHN0YXJ0XCIsXCJ0b3VjaGVuZFwiLFwibW91c2Vkb3duXCIsXCJtb3VzZXVwXCIsXCJjbGlja1wiLFwia2V5ZG93blwiXSx0PXtjYXB0dXJlOiEwLHBhc3NpdmU6ITB9O2Z1bmN0aW9uIGUobil7cmV0dXJuISFuJiZ0eXBlb2Ygbi5yZXN1bWU9PVwiZnVuY3Rpb25cIiYmdHlwZW9mIG4uY3JlYXRlQnVmZmVyU291cmNlPT1cImZ1bmN0aW9uXCImJnR5cGVvZiBuLnN0YXRlPT1cInN0cmluZ1wifWZ1bmN0aW9uIG8obil7dmFyIHQ9bi5jcmVhdGVCdWZmZXJTb3VyY2UoKTt0LmJ1ZmZlcj1uLmNyZWF0ZUJ1ZmZlcigxLDEsMjIwNTApLHQuY29ubmVjdChuLmRlc3RpbmF0aW9uKSx0Lm9uZW5kZWQ9ZnVuY3Rpb24oKXt0LmRpc2Nvbm5lY3QoKX0sdHlwZW9mIHQuc3RhcnQ9PVwiZnVuY3Rpb25cIj90LnN0YXJ0KDApOnR5cGVvZiB0Lm5vdGVPbj09XCJmdW5jdGlvblwiJiZ0Lm5vdGVPbigwKX1mdW5jdGlvbiByKHIpe3JldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbih1LGkpe2lmKCFyfHwhZShyKSl7aShuZXcgRXJyb3IoXCJ3ZWJBdWRpb1VubG9jazogaW52YWxpZCBBdWRpb0NvbnRleHRcIikpO3JldHVybn1pZihyLnN0YXRlPT09XCJydW5uaW5nXCIpe3UoITEpO3JldHVybn12YXIgYz1mdW5jdGlvbiBlKGUpe3ZhciBvPWUrXCJFdmVudExpc3RlbmVyXCI7Zm9yKHZhciByPTA7cjxuLmxlbmd0aDtyKyspZG9jdW1lbnRbb10obltyXSxhLHQpfSxmPSExLGE9ZnVuY3Rpb24gbigpe2Z8fChmPSEwLG8ociksci5yZXN1bWUoKS50aGVuKGZ1bmN0aW9uKCl7aWYoci5zdGF0ZT09PVwicnVubmluZ1wiKXtjKFwicmVtb3ZlXCIpLHUoITApO3JldHVybn1mPSExfSkuY2F0Y2goZnVuY3Rpb24oKXtmPSExfSkpfTtjKFwiYWRkXCIpfSl9ZXhwb3J0e3IgYXMgZGVmYXVsdH07XG5cblxuLy8vLy8vLy8vLy8vLy8vLy8vXG4vLyBXRUJQQUNLIEZPT1RFUlxuLy8gLi9ub2RlX21vZHVsZXMvd2ViLWF1ZGlvLXVubG9jay9kaXN0L2luZGV4Lm1pbi5tanNcbi8vIG1vZHVsZSBpZCA9IDBcbi8vIG1vZHVsZSBjaHVua3MgPSAwIiwiaW1wb3J0IHdlYkF1ZGlvVG91Y2hVbmxvY2sgZnJvbSAnd2ViLWF1ZGlvLXRvdWNoLXVubG9jayc7XHJcbmltcG9ydCB7IHByaW50RXJyb3IsIHNldE1lc3NhZ2UgfSBmcm9tICcuL3VpJztcclxuXHJcbmxldCBBdWRpb0NvbnRleHQgPSAoPGFueT53aW5kb3cpLkF1ZGlvQ29udGV4dCB8fCAoPGFueT53aW5kb3cpLndlYmtpdEF1ZGlvQ29udGV4dDtcclxuXHJcbmlmKCFBdWRpb0NvbnRleHQpXHJcbntcclxuICAgIHByaW50RXJyb3IoJ1NlZW1zIGxpa2UgV2ViIEF1ZGlvIEFQSSBpcyBub3Qgc3VwcG9ydGVkIGhlcmUgOignKTtcclxufVxyXG5lbHNlXHJcbntcclxuICAgIGxldCBsb2FkZWQgPSBmYWxzZTtcclxuICAgIGxldCBsb2NrZWQgPSB0cnVlO1xyXG4gICAgbGV0IHVzZXJVbmxvY2tlZCA9IGZhbHNlO1xyXG4gICAgbGV0IGVycm9yZWQgPSBmYWxzZTtcclxuXHJcbiAgICBsZXQgY29udGV4dCA9IG5ldyBBdWRpb0NvbnRleHQoKTtcclxuXHJcbiAgICB3ZWJBdWRpb1RvdWNoVW5sb2NrKGNvbnRleHQpLnRoZW4oKHVubG9ja2VkOiBib29sZWFuKSA9PiB7XHJcblxyXG4gICAgICAgICAgICBpZiAoZXJyb3JlZClcclxuICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBsb2NrZWQgPSBmYWxzZTtcclxuICAgICAgICAgICAgdXNlclVubG9ja2VkID0gdW5sb2NrZWQ7XHJcblxyXG4gICAgICAgICAgICBpZiAodXNlclVubG9ja2VkKVxyXG4gICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICBpZiAobG9hZGVkKVxyXG4gICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIHNldE1lc3NhZ2UoJ21lc3NhZ2UnLCAndGhlcmUnKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgc2V0TWVzc2FnZSgnc3RhdHVzJywgJ3BsYXlpbmcnKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGVsc2VcclxuICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICBzZXRNZXNzYWdlKCdtZXNzYWdlJywgJ2FiaXQnKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBlbHNlXHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgIHNldE1lc3NhZ2UoJ21lc3NhZ2UnLCAnZmluZScpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSxcclxuICAgICAgICAocmVhc29uOiBhbnkpID0+XHJcbiAgICAgICAge1xyXG4gICAgICAgICAgICBlcnJvcmVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgICAgIHByaW50RXJyb3IocmVhc29uKTtcclxuICAgICAgICB9XHJcbiAgICApO1xyXG5cclxuICAgIGxldCByZXF1ZXN0ID0gbmV3IFhNTEh0dHBSZXF1ZXN0KCk7XHJcbiAgICByZXF1ZXN0Lm9wZW4oJ0dFVCcsICdhc3NldHMvYXVkaW8vMzY2NzYyNDQ2NC5tcDMnLCB0cnVlKTtcclxuICAgIHJlcXVlc3QucmVzcG9uc2VUeXBlID0gJ2FycmF5YnVmZmVyJztcclxuICAgIHJlcXVlc3Qub25sb2FkID0gKCkgPT5cclxuICAgIHtcclxuICAgICAgICBpZiAoZXJyb3JlZClcclxuICAgICAgICB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHNldE1lc3NhZ2UoJ3N0YXR1cycsICdkZWNvZGluZycpO1xyXG5cclxuICAgICAgICBjb250ZXh0LmRlY29kZUF1ZGlvRGF0YShyZXF1ZXN0LnJlc3BvbnNlLCAoYnVmZmVyOiBBdWRpb0J1ZmZlcikgPT4ge1xyXG5cclxuICAgICAgICAgICAgICAgIGlmIChlcnJvcmVkKVxyXG4gICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBsZXQgc291cmNlID0gY29udGV4dC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcclxuICAgICAgICAgICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XHJcbiAgICAgICAgICAgICAgICBzb3VyY2UuY29ubmVjdChjb250ZXh0LmRlc3RpbmF0aW9uKTtcclxuICAgICAgICAgICAgICAgIHNvdXJjZS5zdGFydCgpO1xyXG5cclxuICAgICAgICAgICAgICAgIGxvYWRlZCA9IHRydWU7XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKGxvY2tlZClcclxuICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICBzZXRNZXNzYWdlKCdzdGF0dXMnLCAnd2FpdGluZycpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgZWxzZVxyXG4gICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmICh1c2VyVW5sb2NrZWQpXHJcbiAgICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBzZXRNZXNzYWdlKCdtZXNzYWdlJywgJ3RoZXJlJyk7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICBzZXRNZXNzYWdlKCdzdGF0dXMnLCAncGxheWluZycpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAoZTogRXJyb3JFdmVudCkgPT4ge1xyXG5cclxuICAgICAgICAgICAgICAgIGVycm9yZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICAgICAgICAgIHByaW50RXJyb3IoZSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICApO1xyXG4gICAgfTtcclxuICAgIHJlcXVlc3Quc2VuZCgpO1xyXG5cclxuICAgIHdpbmRvdy5vbmJsdXIgPSAoKSA9PlxyXG4gICAge1xyXG4gICAgICAgIGlmICghbG9ja2VkKVxyXG4gICAgICAgIHtcclxuICAgICAgICAgICAgY29udGV4dC5zdXNwZW5kKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfTtcclxuXHJcbiAgICB3aW5kb3cub25mb2N1cyA9ICgpID0+XHJcbiAgICB7XHJcbiAgICAgICAgaWYgKCFsb2NrZWQpXHJcbiAgICAgICAge1xyXG4gICAgICAgICAgICBjb250ZXh0LnJlc3VtZSgpO1xyXG4gICAgICAgIH1cclxuICAgIH07XHJcbn1cclxuXG5cblxuLy8gV0VCUEFDSyBGT09URVIgLy9cbi8vIC4vc3JjL2luZGV4LnRzIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gJ3dlYi1hdWRpby11bmxvY2snO1xyXG5leHBvcnQgKiBmcm9tICd3ZWItYXVkaW8tdW5sb2NrJztcclxuXG5cblxuLy8vLy8vLy8vLy8vLy8vLy8vXG4vLyBXRUJQQUNLIEZPT1RFUlxuLy8gLi9ub2RlX21vZHVsZXMvd2ViLWF1ZGlvLXRvdWNoLXVubG9jay9kaXN0L2luZGV4Lm1qc1xuLy8gbW9kdWxlIGlkID0gMlxuLy8gbW9kdWxlIGNodW5rcyA9IDAiLCJsZXQgcG9zaXRpb25Gb290ZXIgPSAoKSA9PlxyXG57XHJcbiAgICBsZXQgcHJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoJ3ByZScpWzBdO1xyXG4gICAgbGV0IGZvb3RlciA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKCdmb290ZXInKVswXTtcclxuXHJcbiAgICBmb290ZXIuc3R5bGUuYm90dG9tID0gTWF0aC5taW4od2luZG93LmlubmVySGVpZ2h0IC0gcHJlLm9mZnNldEhlaWdodCwgMCkgKyAncHgnO1xyXG59O1xyXG5cclxuZXhwb3J0IGxldCBoaWRlRm9vdGVyID0gKCkgPT5cclxue1xyXG4gICAgbGV0IGZvb3RlciA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKCdmb290ZXInKVswXTtcclxuICAgIGZvb3Rlci5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xyXG59O1xyXG5cclxuZXhwb3J0IGxldCBzZXRNZXNzYWdlID0gKGlkOiBzdHJpbmcsIGtleTogc3RyaW5nKSA9PlxyXG57XHJcbiAgICBsZXQgbWVzc2FnZXM6IHsgW2tleTogc3RyaW5nXTogc3RyaW5nIH0gPSB7XHJcbiAgICAgICAgdGFwOiAgICAgIGBUYXAgYW55d2hlcmUgdG8gdW5sb2NrLi4uYCxcclxuICAgICAgICBsb2FkaW5nOiAgYExvYWRpbmcgYXVkaW8uLi5gLFxyXG4gICAgICAgIHRoZXJlOiAgICBgVGhlcmUgeW91IGdvIWAsXHJcbiAgICAgICAgcGxheWluZzogIGBQbGF5aW5nIHN3ZWV0LCBzd2VldCBtdXNpYyFgLFxyXG4gICAgICAgIGFiaXQ6ICAgICBgSnVzdCBhIGJpdCBtb3JlLi4uYCxcclxuICAgICAgICBmaW5lOiAgICAgYFlvdSdyZSBmaW5lIGhlcmUsXFxudHJ5IGl0IG9uIGFuIGlPUyBkZXZpY2UuYCxcclxuICAgICAgICBkZWNvZGluZzogYERlY29kaW5nIGF1ZGlvLi4uYCxcclxuICAgICAgICB3YWl0aW5nOiAgYFdhaXRpbmcgZm9yIHRvdWNoIHVubG9jay4uLmBcclxuICAgIH07XHJcblxyXG4gICAgbGV0IGVsZW1lbnQgPSA8SFRNTEVsZW1lbnQ+ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpO1xyXG4gICAgZWxlbWVudC50ZXh0Q29udGVudCA9IG1lc3NhZ2VzW2tleV07XHJcblxyXG4gICAgcG9zaXRpb25Gb290ZXIoKTtcclxufTtcclxuXHJcbnNldE1lc3NhZ2UoJ21lc3NhZ2UnLCAndGFwJyk7XHJcbnNldE1lc3NhZ2UoJ3N0YXR1cycsICdsb2FkaW5nJyk7XHJcblxyXG5sZXQgcmVzaXplRXJyb3JzID0gKCkgPT5cclxue1xyXG4gICAgbGV0IHJvdyA9IDxIVE1MRWxlbWVudD5kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncm93Jyk7XHJcbiAgICBsZXQgZXJyb3JzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZSgnZXJyb3ItbWVzc2FnZScpO1xyXG5cclxuICAgIGZvciAobGV0IGk9MDsgaTxlcnJvcnMubGVuZ3RoOyBpKyspXHJcbiAgICB7XHJcbiAgICAgICAgKDxIVE1MRWxlbWVudD5lcnJvcnNbaV0pLnN0eWxlLndpZHRoID0gKHJvdy5vZmZzZXRXaWR0aCAqIDAuNykgKyAncHgnO1xyXG4gICAgfVxyXG59O1xyXG5cclxuZXhwb3J0IGxldCBwcmludEVycm9yID0gKGVycm9yOiBhbnkpID0+XHJcbntcclxuICAgIGxldCBtZXNzYWdlID0gPEhUTUxFbGVtZW50PmRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZXNzYWdlJyk7XHJcbiAgICBtZXNzYWdlLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImVycm9yXCI+RVJST1IhPC9zcGFuPjxicj48YnI+PHNwYW4gY2xhc3M9XCJlcnJvci1tZXNzYWdlXCI+JHtlcnJvcn08L3NwYW4+YDtcclxuXHJcbiAgICBsZXQgc3RhdHVzID0gPEhUTUxFbGVtZW50PmRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0dXMnKTtcclxuICAgIHN0YXR1cy5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJlcnJvci1tZXNzYWdlXCI+U2VlbXMgbGlrZSB0aGlzIGFwcHJvYWNoIGNhbid0IGJlIHVzZWQgd2l0aCBjdXJyZW50IGltcGxlbWVudGF0aW9uIG9mIFdlYiBBdWRpbyBBUEkuIFdlJ3JlIHNvcnJ5IGFib3V0IHRoYXQsIGhvd2V2ZXIgeW91IGNhbiBvcGVuIGFuIGlzc3VlIDxhIGhyZWY9XCJodHRwczovL2dpdGh1Yi5jb20vcGF2bGUtZ29sb3Nrb2tvdmljL3dlYi1hdWRpby10b3VjaC11bmxvY2svaXNzdWVzXCI+aGVyZTwvYT4gYW5kIHdlJ2xsIHRyeSB0byBzb3J0IGl0IG91dC48L3NwYW4+YDtcclxuXHJcbiAgICByZXNpemVFcnJvcnMoKTtcclxuXHJcbiAgICBoaWRlRm9vdGVyKCk7XHJcbn07XHJcblxyXG53aW5kb3cub25sb2FkID0gd2luZG93Lm9ucmVzaXplID0gKGU6IEV2ZW50KSA9PlxyXG57XHJcbiAgICBsZXQgcm93ID0gPEhUTUxFbGVtZW50PmRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyb3cnKTtcclxuICAgIGxldCBzY2FsZSA9IDE7XHJcblxyXG4gICAgaWYgKHdpbmRvdy5pbm5lcldpZHRoIDw9IDQ1MClcclxuICAgIHtcclxuICAgICAgICBsZXQgbWFyZ2luID0gODtcclxuICAgICAgICBzY2FsZSA9IHdpbmRvdy5pbm5lcldpZHRoIC8gKHJvdy5vZmZzZXRXaWR0aCArIDIqbWFyZ2luKTtcclxuICAgIH1cclxuXHJcbiAgICBkb2N1bWVudC5ib2R5LnN0eWxlLmZvbnRTaXplID0gYCR7c2NhbGV9ZW1gO1xyXG5cclxuICAgIHJlc2l6ZUVycm9ycygpO1xyXG5cclxuICAgIHBvc2l0aW9uRm9vdGVyKCk7XHJcbn07XHJcblxuXG5cbi8vIFdFQlBBQ0sgRk9PVEVSIC8vXG4vLyAuL3NyYy91aS50cyJdLCJzb3VyY2VSb290IjoiIn0=