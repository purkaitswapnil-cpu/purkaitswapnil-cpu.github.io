(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,68971,(e,t,r)=>{t.exports=(function t(r,n,o){function i(l,s){if(!n[l]){if(!r[l]){var c=e.t;return!s&&c?c(l,!0):a(l,!0)}s=n[l]={exports:{}},r[l][0].call(s.exports,function(e){return i(r[l][1][e]||e)},s,s.exports,t,r,n,o)}return n[l].exports}for(var a=e.t,l=0;l<o.length;l++)i(o[l]);return i})({1:[function(e,t,r){(function(n,o,i,a,l,s,c,u,d){"use strict";var p=e("crypto");function h(e,t){var r;return void 0===(r="passthrough"!==(t=g(e,t)).algorithm?p.createHash(t.algorithm):new _).write&&(r.write=r.update,r.end=r.update),b(t,r).dispatch(e),r.update||r.end(""),r.digest?r.digest("buffer"===t.encoding?void 0:t.encoding):(e=r.read(),"buffer"!==t.encoding?e.toString(t.encoding):e)}(r=t.exports=h).sha1=function(e){return h(e)},r.keys=function(e){return h(e,{excludeValues:!0,algorithm:"sha1",encoding:"hex"})},r.MD5=function(e){return h(e,{algorithm:"md5",encoding:"hex"})},r.keysMD5=function(e){return h(e,{algorithm:"md5",encoding:"hex",excludeValues:!0})};var f=p.getHashes?p.getHashes().slice():["sha1","md5"],v=(f.push("passthrough"),["buffer","hex","binary","base64"]);function g(e,t){var r={};if(r.algorithm=(t=t||{}).algorithm||"sha1",r.encoding=t.encoding||"hex",r.excludeValues=!!t.excludeValues,r.algorithm=r.algorithm.toLowerCase(),r.encoding=r.encoding.toLowerCase(),r.ignoreUnknown=!0===t.ignoreUnknown,r.respectType=!1!==t.respectType,r.respectFunctionNames=!1!==t.respectFunctionNames,r.respectFunctionProperties=!1!==t.respectFunctionProperties,r.unorderedArrays=!0===t.unorderedArrays,r.unorderedSets=!1!==t.unorderedSets,r.unorderedObjects=!1!==t.unorderedObjects,r.replacer=t.replacer||void 0,r.excludeKeys=t.excludeKeys||void 0,void 0===e)throw Error("Object argument required.");for(var n=0;n<f.length;++n)f[n].toLowerCase()===r.algorithm.toLowerCase()&&(r.algorithm=f[n]);if(-1===f.indexOf(r.algorithm))throw Error('Algorithm "'+r.algorithm+'"  not supported. supported values: '+f.join(", "));if(-1===v.indexOf(r.encoding)&&"passthrough"!==r.algorithm)throw Error('Encoding "'+r.encoding+'"  not supported. supported values: '+v.join(", "));return r}function m(e){if("function"==typeof e)return null!=/^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(e))}function b(e,t,r){function n(e){return t.update?t.update(e,"utf8"):t.write(e,"utf8")}return r=r||[],{dispatch:function(t){return this["_"+(null===(t=e.replacer?e.replacer(t):t)?"null":typeof t)](t)},_object:function(t){var o,a=Object.prototype.toString.call(t),l=/\[object (.*)\]/i.exec(a);if(l=(l=l?l[1]:"unknown:["+a+"]").toLowerCase(),0<=(a=r.indexOf(t)))return this.dispatch("[CIRCULAR:"+a+"]");if(r.push(t),void 0!==i&&i.isBuffer&&i.isBuffer(t))return n("buffer:"),n(t);if("object"===l||"function"===l||"asyncfunction"===l)return a=Object.keys(t),e.unorderedObjects&&(a=a.sort()),!1===e.respectType||m(t)||a.splice(0,0,"prototype","__proto__","constructor"),e.excludeKeys&&(a=a.filter(function(t){return!e.excludeKeys(t)})),n("object:"+a.length+":"),o=this,a.forEach(function(r){o.dispatch(r),n(":"),e.excludeValues||o.dispatch(t[r]),n(",")});if(!this["_"+l]){if(e.ignoreUnknown)return n("["+l+"]");throw Error('Unknown object type "'+l+'"')}this["_"+l](t)},_array:function(t,o){o=void 0!==o?o:!1!==e.unorderedArrays;var i=this;if(n("array:"+t.length+":"),!o||t.length<=1)return t.forEach(function(e){return i.dispatch(e)});var a=[],o=t.map(function(t){var n=new _,o=r.slice();return b(e,n,o).dispatch(t),a=a.concat(o.slice(r.length)),n.read().toString()});return r=r.concat(a),o.sort(),this._array(o,!1)},_date:function(e){return n("date:"+e.toJSON())},_symbol:function(e){return n("symbol:"+e.toString())},_error:function(e){return n("error:"+e.toString())},_boolean:function(e){return n("bool:"+e.toString())},_string:function(e){n("string:"+e.length+":"),n(e.toString())},_function:function(t){n("fn:"),m(t)?this.dispatch("[native]"):this.dispatch(t.toString()),!1!==e.respectFunctionNames&&this.dispatch("function-name:"+String(t.name)),e.respectFunctionProperties&&this._object(t)},_number:function(e){return n("number:"+e.toString())},_xml:function(e){return n("xml:"+e.toString())},_null:function(){return n("Null")},_undefined:function(){return n("Undefined")},_regexp:function(e){return n("regex:"+e.toString())},_uint8array:function(e){return n("uint8array:"),this.dispatch(Array.prototype.slice.call(e))},_uint8clampedarray:function(e){return n("uint8clampedarray:"),this.dispatch(Array.prototype.slice.call(e))},_int8array:function(e){return n("int8array:"),this.dispatch(Array.prototype.slice.call(e))},_uint16array:function(e){return n("uint16array:"),this.dispatch(Array.prototype.slice.call(e))},_int16array:function(e){return n("int16array:"),this.dispatch(Array.prototype.slice.call(e))},_uint32array:function(e){return n("uint32array:"),this.dispatch(Array.prototype.slice.call(e))},_int32array:function(e){return n("int32array:"),this.dispatch(Array.prototype.slice.call(e))},_float32array:function(e){return n("float32array:"),this.dispatch(Array.prototype.slice.call(e))},_float64array:function(e){return n("float64array:"),this.dispatch(Array.prototype.slice.call(e))},_arraybuffer:function(e){return n("arraybuffer:"),this.dispatch(new Uint8Array(e))},_url:function(e){return n("url:"+e.toString())},_map:function(t){return n("map:"),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_set:function(t){return n("set:"),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_file:function(e){return n("file:"),this.dispatch([e.name,e.size,e.type,e.lastModfied])},_blob:function(){if(e.ignoreUnknown)return n("[blob]");throw Error('Hashing Blob objects is currently not supported\n(see https://github.com/puleos/object-hash/issues/26)\nUse "options.replacer" or "options.ignoreUnknown"\n')},_domwindow:function(){return n("domwindow")},_bigint:function(e){return n("bigint:"+e.toString())},_process:function(){return n("process")},_timer:function(){return n("timer")},_pipe:function(){return n("pipe")},_tcp:function(){return n("tcp")},_udp:function(){return n("udp")},_tty:function(){return n("tty")},_statwatcher:function(){return n("statwatcher")},_securecontext:function(){return n("securecontext")},_connection:function(){return n("connection")},_zlib:function(){return n("zlib")},_context:function(){return n("context")},_nodescript:function(){return n("nodescript")},_httpparser:function(){return n("httpparser")},_dataview:function(){return n("dataview")},_signal:function(){return n("signal")},_fsevent:function(){return n("fsevent")},_tlswrap:function(){return n("tlswrap")}}}function _(){return{buf:"",write:function(e){this.buf+=e},end:function(e){this.buf+=e},read:function(){return this.buf}}}r.writeToStream=function(e,t,r){return void 0===r&&(r=t,t={}),b(t=g(e,t),r).dispatch(e)}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/fake_9a5aa49d.js","/")},{buffer:3,crypto:5,lYpoI2:11}],2:[function(e,t,r){(function(e,t,n,o,i,a,l,s,c){!function(e){"use strict";var t="u">typeof Uint8Array?Uint8Array:Array;function r(e){return 43===(e=e.charCodeAt(0))||45===e?62:47===e||95===e?63:e<48?-1:e<58?e-48+26+26:e<91?e-65:e<123?e-97+26:void 0}e.toByteArray=function(e){if(0<e.length%4)throw Error("Invalid string. Length must be a multiple of 4");var n,o,i=e.length,i="="===e.charAt(i-2)?2:+("="===e.charAt(i-1)),a=new t(3*e.length/4-i),l=0<i?e.length-4:e.length,s=0;function c(e){a[s++]=e}for(n=0;n<l;n+=4)c((0xff0000&(o=r(e.charAt(n))<<18|r(e.charAt(n+1))<<12|r(e.charAt(n+2))<<6|r(e.charAt(n+3))))>>16),c((65280&o)>>8),c(255&o);return 2==i?c(255&(o=r(e.charAt(n))<<2|r(e.charAt(n+1))>>4)):1==i&&(c((o=r(e.charAt(n))<<10|r(e.charAt(n+1))<<4|r(e.charAt(n+2))>>2)>>8&255),c(255&o)),a},e.fromByteArray=function(e){var t,r,n,o,i=e.length%3,a="";function l(e){return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(e)}for(t=0,n=e.length-i;t<n;t+=3)a+=l((o=r=(e[t]<<16)+(e[t+1]<<8)+e[t+2])>>18&63)+l(o>>12&63)+l(o>>6&63)+l(63&o);switch(i){case 1:a=(a+=l((r=e[e.length-1])>>2))+l(r<<4&63)+"==";break;case 2:a=(a=(a+=l((r=(e[e.length-2]<<8)+e[e.length-1])>>10))+l(r>>4&63))+l(r<<2&63)+"="}return a}}(void 0===r?this.base64js={}:r)}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/base64-js/lib/b64.js","/node_modules/gulp-browserify/node_modules/base64-js/lib")},{buffer:3,lYpoI2:11}],3:[function(e,t,r){(function(t,n,o,i,a,l,s,c,u){var d=e("base64-js"),p=e("ieee754");function o(e,t,r){if(!(this instanceof o))return new o(e,t,r);var n,i,a,l,s=typeof e;if("base64"===t&&"string"==s)for(e=(l=e).trim?l.trim():l.replace(/^\s+|\s+$/g,"");e.length%4!=0;)e+="=";if("number"==s)n=j(e);else if("string"==s)n=o.byteLength(e,t);else{if("object"!=s)throw Error("First argument needs to be a number, array or string.");n=j(e.length)}if(o._useTypedArrays?i=o._augment(new Uint8Array(n)):((i=this).length=n,i._isBuffer=!0),o._useTypedArrays&&"number"==typeof e.byteLength)i._set(e);else if(E(l=e)||o.isBuffer(l)||l&&"object"==typeof l&&"number"==typeof l.length)for(a=0;a<n;a++)o.isBuffer(e)?i[a]=e.readUInt8(a):i[a]=e[a];else if("string"==s)i.write(e,0,t);else if("number"==s&&!o._useTypedArrays&&!r)for(a=0;a<n;a++)i[a]=0;return i}function h(e,t,r,n){n||(F("boolean"==typeof r,"missing or invalid endian"),F(null!=t,"missing offset"),F(t+1<e.length,"Trying to read beyond buffer length"));var o,n=e.length;if(!(n<=t))return r?(o=e[t],t+1<n&&(o|=e[t+1]<<8)):(o=e[t]<<8,t+1<n&&(o|=e[t+1])),o}function f(e,t,r,n){n||(F("boolean"==typeof r,"missing or invalid endian"),F(null!=t,"missing offset"),F(t+3<e.length,"Trying to read beyond buffer length"));var o,n=e.length;if(!(n<=t))return r?(t+2<n&&(o=e[t+2]<<16),t+1<n&&(o|=e[t+1]<<8),o|=e[t],t+3<n&&(o+=e[t+3]<<24>>>0)):(t+1<n&&(o=e[t+1]<<16),t+2<n&&(o|=e[t+2]<<8),t+3<n&&(o|=e[t+3]),o+=e[t]<<24>>>0),o}function v(e,t,r,n){if(n||(F("boolean"==typeof r,"missing or invalid endian"),F(null!=t,"missing offset"),F(t+1<e.length,"Trying to read beyond buffer length")),!(e.length<=t))return 32768&(n=h(e,t,r,!0))?-1*(65535-n+1):n}function g(e,t,r,n){if(n||(F("boolean"==typeof r,"missing or invalid endian"),F(null!=t,"missing offset"),F(t+3<e.length,"Trying to read beyond buffer length")),!(e.length<=t))return 0x80000000&(n=f(e,t,r,!0))?-1*(0xffffffff-n+1):n}function m(e,t,r,n){return n||(F("boolean"==typeof r,"missing or invalid endian"),F(t+3<e.length,"Trying to read beyond buffer length")),p.read(e,t,r,23,4)}function b(e,t,r,n){return n||(F("boolean"==typeof r,"missing or invalid endian"),F(t+7<e.length,"Trying to read beyond buffer length")),p.read(e,t,r,52,8)}function _(e,t,r,n,o){if(o||(F(null!=t,"missing value"),F("boolean"==typeof n,"missing or invalid endian"),F(null!=r,"missing offset"),F(r+1<e.length,"trying to write beyond buffer length"),T(t,65535)),!((o=e.length)<=r))for(var i=0,a=Math.min(o-r,2);i<a;i++)e[r+i]=(t&255<<8*(n?i:1-i))>>>8*(n?i:1-i)}function k(e,t,r,n,o){if(o||(F(null!=t,"missing value"),F("boolean"==typeof n,"missing or invalid endian"),F(null!=r,"missing offset"),F(r+3<e.length,"trying to write beyond buffer length"),T(t,0xffffffff)),!((o=e.length)<=r))for(var i=0,a=Math.min(o-r,4);i<a;i++)e[r+i]=t>>>8*(n?i:3-i)&255}function x(e,t,r,n,o){o||(F(null!=t,"missing value"),F("boolean"==typeof n,"missing or invalid endian"),F(null!=r,"missing offset"),F(r+1<e.length,"Trying to write beyond buffer length"),D(t,32767,-32768)),e.length<=r||_(e,0<=t?t:65535+t+1,r,n,o)}function y(e,t,r,n,o){o||(F(null!=t,"missing value"),F("boolean"==typeof n,"missing or invalid endian"),F(null!=r,"missing offset"),F(r+3<e.length,"Trying to write beyond buffer length"),D(t,0x7fffffff,-0x80000000)),e.length<=r||k(e,0<=t?t:0xffffffff+t+1,r,n,o)}function w(e,t,r,n,o){o||(F(null!=t,"missing value"),F("boolean"==typeof n,"missing or invalid endian"),F(null!=r,"missing offset"),F(r+3<e.length,"Trying to write beyond buffer length"),L(t,34028234663852886e22,-34028234663852886e22)),e.length<=r||p.write(e,t,r,n,23,4)}function I(e,t,r,n,o){o||(F(null!=t,"missing value"),F("boolean"==typeof n,"missing or invalid endian"),F(null!=r,"missing offset"),F(r+7<e.length,"Trying to write beyond buffer length"),L(t,17976931348623157e292,-17976931348623157e292)),e.length<=r||p.write(e,t,r,n,52,8)}r.Buffer=o,r.SlowBuffer=o,r.INSPECT_MAX_BYTES=50,o.poolSize=8192,o._useTypedArrays=function(){try{var e=new ArrayBuffer(0),t=new Uint8Array(e);return t.foo=function(){return 42},42===t.foo()&&"function"==typeof t.subarray}catch(e){return!1}}(),o.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"binary":case"base64":case"raw":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},o.isBuffer=function(e){return!(null==e||!e._isBuffer)},o.byteLength=function(e,t){var r;switch(e+="",t||"utf8"){case"hex":r=e.length/2;break;case"utf8":case"utf-8":r=M(e).length;break;case"ascii":case"binary":case"raw":r=e.length;break;case"base64":r=A(e).length;break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":r=2*e.length;break;default:throw Error("Unknown encoding")}return r},o.concat=function(e,t){if(F(E(e),"Usage: Buffer.concat(list, [totalLength])\nlist should be an Array."),0===e.length)return new o(0);if(1===e.length)return e[0];if("number"!=typeof t)for(i=t=0;i<e.length;i++)t+=e[i].length;for(var r=new o(t),n=0,i=0;i<e.length;i++){var a=e[i];a.copy(r,n),n+=a.length}return r},o.prototype.write=function(e,t,r,n){isFinite(t)?isFinite(r)||(n=r,r=void 0):(h=n,n=t,t=r,r=h),t=Number(t)||0;var i,a,l,s,c,u,d,p,h=this.length-t;switch((!r||h<(r=Number(r)))&&(r=h),n=String(n||"utf8").toLowerCase()){case"hex":c=function(e,t,r,n){r=Number(r)||0;var i=e.length-r;(!n||i<(n=Number(n)))&&(n=i),F((i=t.length)%2==0,"Invalid hex string"),i/2<n&&(n=i/2);for(var a=0;a<n;a++){var l=parseInt(t.substr(2*a,2),16);F(!isNaN(l),"Invalid hex string"),e[r+a]=l}return o._charsWritten=2*a,a}(this,e,t,r);break;case"utf8":case"utf-8":u=this,d=t,p=r,c=o._charsWritten=P(M(e),u,d,p);break;case"ascii":case"binary":i=t,a=r,c=o._charsWritten=P(function(e){for(var t=[],r=0;r<e.length;r++)t.push(255&e.charCodeAt(r));return t}(e),this,i,a);break;case"base64":u=this,d=t,p=r,c=o._charsWritten=P(A(e),u,d,p);break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":l=t,s=r,c=o._charsWritten=P(function(e){for(var t,r,n=[],o=0;o<e.length;o++)t=(r=e.charCodeAt(o))>>8,n.push(r%=256),n.push(t);return n}(e),this,l,s);break;default:throw Error("Unknown encoding")}return c},o.prototype.toString=function(e,t,r){var n,o,i;if(e=String(e||"utf8").toLowerCase(),t=Number(t)||0,(r=void 0!==r?Number(r):this.length)===t)return"";switch(e){case"hex":n=function(e,t,r){var n=e.length;(!t||t<0)&&(t=0),(!r||r<0||n<r)&&(r=n);for(var o="",i=t;i<r;i++)o+=C(e[i]);return o}(this,t,r);break;case"utf8":case"utf-8":n=function(e,t,r){var n="",o="";r=Math.min(e.length,r);for(var i=t;i<r;i++)e[i]<=127?(n+=O(o)+String.fromCharCode(e[i]),o=""):o+="%"+e[i].toString(16);return n+O(o)}(this,t,r);break;case"ascii":case"binary":n=function(e,t,r){var n="";r=Math.min(e.length,r);for(var o=t;o<r;o++)n+=String.fromCharCode(e[o]);return n}(this,t,r);break;case"base64":i=r,n=0===(o=t)&&i===this.length?d.fromByteArray(this):d.fromByteArray(this.slice(o,i));break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":n=function(e,t,r){for(var n=e.slice(t,r),o="",i=0;i<n.length;i+=2)o+=String.fromCharCode(n[i]+256*n[i+1]);return o}(this,t,r);break;default:throw Error("Unknown encoding")}return n},o.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}},o.prototype.copy=function(e,t,r,n){if(t=t||0,(n=n||0===n?n:this.length)!==(r=r||0)&&0!==e.length&&0!==this.length){F(r<=n,"sourceEnd < sourceStart"),F(0<=t&&t<e.length,"targetStart out of bounds"),F(0<=r&&r<this.length,"sourceStart out of bounds"),F(0<=n&&n<=this.length,"sourceEnd out of bounds"),n>this.length&&(n=this.length);var i=(n=e.length-t<n-r?e.length-t+r:n)-r;if(i<100||!o._useTypedArrays)for(var a=0;a<i;a++)e[a+t]=this[a+r];else e._set(this.subarray(r,r+i),t)}},o.prototype.slice=function(e,t){var r=this.length;if(e=z(e,r,0),t=z(t,r,r),o._useTypedArrays)return o._augment(this.subarray(e,t));for(var n=t-e,i=new o(n,void 0,!0),a=0;a<n;a++)i[a]=this[a+e];return i},o.prototype.get=function(e){return console.log(".get() is deprecated. Access using array indexes instead."),this.readUInt8(e)},o.prototype.set=function(e,t){return console.log(".set() is deprecated. Access using array indexes instead."),this.writeUInt8(e,t)},o.prototype.readUInt8=function(e,t){if(t||(F(null!=e,"missing offset"),F(e<this.length,"Trying to read beyond buffer length")),!(e>=this.length))return this[e]},o.prototype.readUInt16LE=function(e,t){return h(this,e,!0,t)},o.prototype.readUInt16BE=function(e,t){return h(this,e,!1,t)},o.prototype.readUInt32LE=function(e,t){return f(this,e,!0,t)},o.prototype.readUInt32BE=function(e,t){return f(this,e,!1,t)},o.prototype.readInt8=function(e,t){if(t||(F(null!=e,"missing offset"),F(e<this.length,"Trying to read beyond buffer length")),!(e>=this.length))return 128&this[e]?-1*(255-this[e]+1):this[e]},o.prototype.readInt16LE=function(e,t){return v(this,e,!0,t)},o.prototype.readInt16BE=function(e,t){return v(this,e,!1,t)},o.prototype.readInt32LE=function(e,t){return g(this,e,!0,t)},o.prototype.readInt32BE=function(e,t){return g(this,e,!1,t)},o.prototype.readFloatLE=function(e,t){return m(this,e,!0,t)},o.prototype.readFloatBE=function(e,t){return m(this,e,!1,t)},o.prototype.readDoubleLE=function(e,t){return b(this,e,!0,t)},o.prototype.readDoubleBE=function(e,t){return b(this,e,!1,t)},o.prototype.writeUInt8=function(e,t,r){r||(F(null!=e,"missing value"),F(null!=t,"missing offset"),F(t<this.length,"trying to write beyond buffer length"),T(e,255)),t>=this.length||(this[t]=e)},o.prototype.writeUInt16LE=function(e,t,r){_(this,e,t,!0,r)},o.prototype.writeUInt16BE=function(e,t,r){_(this,e,t,!1,r)},o.prototype.writeUInt32LE=function(e,t,r){k(this,e,t,!0,r)},o.prototype.writeUInt32BE=function(e,t,r){k(this,e,t,!1,r)},o.prototype.writeInt8=function(e,t,r){r||(F(null!=e,"missing value"),F(null!=t,"missing offset"),F(t<this.length,"Trying to write beyond buffer length"),D(e,127,-128)),t>=this.length||(0<=e?this.writeUInt8(e,t,r):this.writeUInt8(255+e+1,t,r))},o.prototype.writeInt16LE=function(e,t,r){x(this,e,t,!0,r)},o.prototype.writeInt16BE=function(e,t,r){x(this,e,t,!1,r)},o.prototype.writeInt32LE=function(e,t,r){y(this,e,t,!0,r)},o.prototype.writeInt32BE=function(e,t,r){y(this,e,t,!1,r)},o.prototype.writeFloatLE=function(e,t,r){w(this,e,t,!0,r)},o.prototype.writeFloatBE=function(e,t,r){w(this,e,t,!1,r)},o.prototype.writeDoubleLE=function(e,t,r){I(this,e,t,!0,r)},o.prototype.writeDoubleBE=function(e,t,r){I(this,e,t,!1,r)},o.prototype.fill=function(e,t,r){if(t=t||0,r=r||this.length,F("number"==typeof(e="string"==typeof(e=e||0)?e.charCodeAt(0):e)&&!isNaN(e),"value is not a number"),F(t<=r,"end < start"),r!==t&&0!==this.length){F(0<=t&&t<this.length,"start out of bounds"),F(0<=r&&r<=this.length,"end out of bounds");for(var n=t;n<r;n++)this[n]=e}},o.prototype.inspect=function(){for(var e=[],t=this.length,n=0;n<t;n++)if(e[n]=C(this[n]),n===r.INSPECT_MAX_BYTES){e[n+1]="...";break}return"<Buffer "+e.join(" ")+">"},o.prototype.toArrayBuffer=function(){if("u"<typeof Uint8Array)throw Error("Buffer.toArrayBuffer not supported in this browser");if(o._useTypedArrays)return new o(this).buffer;for(var e=new Uint8Array(this.length),t=0,r=e.length;t<r;t+=1)e[t]=this[t];return e.buffer};var S=o.prototype;function z(e,t,r){return"number"!=typeof e?r:t<=(e=~~e)?t:0<=e||0<=(e+=t)?e:0}function j(e){return(e=~~Math.ceil(+e))<0?0:e}function E(e){return(Array.isArray||function(e){return"[object Array]"===Object.prototype.toString.call(e)})(e)}function C(e){return e<16?"0"+e.toString(16):e.toString(16)}function M(e){for(var t=[],r=0;r<e.length;r++){var n=e.charCodeAt(r);if(n<=127)t.push(e.charCodeAt(r));else for(var o=r,i=(55296<=n&&n<=57343&&r++,encodeURIComponent(e.slice(o,r+1)).substr(1).split("%")),a=0;a<i.length;a++)t.push(parseInt(i[a],16))}return t}function A(e){return d.toByteArray(e)}function P(e,t,r,n){for(var o=0;o<n&&!(o+r>=t.length||o>=e.length);o++)t[o+r]=e[o];return o}function O(e){try{return decodeURIComponent(e)}catch(e){return String.fromCharCode(65533)}}function T(e,t){F("number"==typeof e,"cannot write a non-number as a number"),F(0<=e,"specified a negative value for writing an unsigned value"),F(e<=t,"value is larger than maximum value for type"),F(Math.floor(e)===e,"value has a fractional component")}function D(e,t,r){F("number"==typeof e,"cannot write a non-number as a number"),F(e<=t,"value larger than maximum allowed value"),F(r<=e,"value smaller than minimum allowed value"),F(Math.floor(e)===e,"value has a fractional component")}function L(e,t,r){F("number"==typeof e,"cannot write a non-number as a number"),F(e<=t,"value larger than maximum allowed value"),F(r<=e,"value smaller than minimum allowed value")}function F(e,t){if(!e)throw Error(t||"Failed assertion")}o._augment=function(e){return e._isBuffer=!0,e._get=e.get,e._set=e.set,e.get=S.get,e.set=S.set,e.write=S.write,e.toString=S.toString,e.toLocaleString=S.toString,e.toJSON=S.toJSON,e.copy=S.copy,e.slice=S.slice,e.readUInt8=S.readUInt8,e.readUInt16LE=S.readUInt16LE,e.readUInt16BE=S.readUInt16BE,e.readUInt32LE=S.readUInt32LE,e.readUInt32BE=S.readUInt32BE,e.readInt8=S.readInt8,e.readInt16LE=S.readInt16LE,e.readInt16BE=S.readInt16BE,e.readInt32LE=S.readInt32LE,e.readInt32BE=S.readInt32BE,e.readFloatLE=S.readFloatLE,e.readFloatBE=S.readFloatBE,e.readDoubleLE=S.readDoubleLE,e.readDoubleBE=S.readDoubleBE,e.writeUInt8=S.writeUInt8,e.writeUInt16LE=S.writeUInt16LE,e.writeUInt16BE=S.writeUInt16BE,e.writeUInt32LE=S.writeUInt32LE,e.writeUInt32BE=S.writeUInt32BE,e.writeInt8=S.writeInt8,e.writeInt16LE=S.writeInt16LE,e.writeInt16BE=S.writeInt16BE,e.writeInt32LE=S.writeInt32LE,e.writeInt32BE=S.writeInt32BE,e.writeFloatLE=S.writeFloatLE,e.writeFloatBE=S.writeFloatBE,e.writeDoubleLE=S.writeDoubleLE,e.writeDoubleBE=S.writeDoubleBE,e.fill=S.fill,e.inspect=S.inspect,e.toArrayBuffer=S.toArrayBuffer,e}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/buffer/index.js","/node_modules/gulp-browserify/node_modules/buffer")},{"base64-js":2,buffer:3,ieee754:10,lYpoI2:11}],4:[function(e,t,r){(function(r,n,o,i,a,l,s,c,u){var o=e("buffer").Buffer,d=new o(4);d.fill(0),t.exports={hash:function(e,t,r,n){for(var i=t(function(e,t){e.length%4!=0&&(r=e.length+(4-e.length%4),e=o.concat([e,d],r));for(var r,n=[],i=t?e.readInt32BE:e.readInt32LE,a=0;a<e.length;a+=4)n.push(i.call(e,a));return n}(e=o.isBuffer(e)?e:new o(e),n),8*e.length),t=n,a=new o(r),l=t?a.writeInt32BE:a.writeInt32LE,s=0;s<i.length;s++)l.call(a,i[s],4*s,!0);return a}}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/helpers.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{buffer:3,lYpoI2:11}],5:[function(e,t,r){(function(t,n,o,i,a,l,s,c,u){var o=e("buffer").Buffer,d=e("./sha"),p=e("./sha256"),h=e("./rng"),f={sha1:d,sha256:p,md5:e("./md5")},v=new o(64);function g(e,t){var r=f[e=e||"sha1"],n=[];return r||m("algorithm:",e,"is not yet supported"),{update:function(e){return o.isBuffer(e)||(e=new o(e)),n.push(e),e.length,this},digest:function(e){var i=o.concat(n),i=t?function(e,t,r){o.isBuffer(t)||(t=new o(t)),o.isBuffer(r)||(r=new o(r)),t.length>64?t=e(t):t.length<64&&(t=o.concat([t,v],64));for(var n=new o(64),i=new o(64),a=0;a<64;a++)n[a]=54^t[a],i[a]=92^t[a];return r=e(o.concat([n,r])),e(o.concat([i,r]))}(r,t,i):r(i);return n=null,e?i.toString(e):i}}}function m(){var e=[].slice.call(arguments).join(" ");throw Error([e,"we accept pull requests\nhttp://github.com/dominictarr/crypto-browserify"].join("\n"))}v.fill(0),r.createHash=function(e){return g(e)},r.createHmac=g,r.randomBytes=function(e,t){if(!t||!t.call)return new o(h(e));try{t.call(this,void 0,new o(h(e)))}catch(e){t(e)}};var b,_=["createCredentials","createCipher","createCipheriv","createDecipher","createDecipheriv","createSign","createVerify","createDiffieHellman","pbkdf2"],k=function(e){r[e]=function(){m("sorry,",e,"is not implemented yet")}};for(b in _)k(_[b])}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/index.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./md5":6,"./rng":7,"./sha":8,"./sha256":9,buffer:3,lYpoI2:11}],6:[function(e,t,r){(function(r,n,o,i,a,l,s,c,u){var d=e("./helpers");function p(e,t){e[t>>5]|=128<<t%32,e[14+(t+64>>>9<<4)]=t;for(var r=0x67452301,n=-0x10325477,o=-0x67452302,i=0x10325476,a=0;a<e.length;a+=16){var l=r,s=n,c=o,u=i,r=f(r,n,o,i,e[a+0],7,-0x28955b88),i=f(i,r,n,o,e[a+1],12,-0x173848aa),o=f(o,i,r,n,e[a+2],17,0x242070db),n=f(n,o,i,r,e[a+3],22,-0x3e423112);r=f(r,n,o,i,e[a+4],7,-0xa83f051),i=f(i,r,n,o,e[a+5],12,0x4787c62a),o=f(o,i,r,n,e[a+6],17,-0x57cfb9ed),n=f(n,o,i,r,e[a+7],22,-0x2b96aff),r=f(r,n,o,i,e[a+8],7,0x698098d8),i=f(i,r,n,o,e[a+9],12,-0x74bb0851),o=f(o,i,r,n,e[a+10],17,-42063),n=f(n,o,i,r,e[a+11],22,-0x76a32842),r=f(r,n,o,i,e[a+12],7,0x6b901122),i=f(i,r,n,o,e[a+13],12,-0x2678e6d),o=f(o,i,r,n,e[a+14],17,-0x5986bc72),r=v(r,n=f(n,o,i,r,e[a+15],22,0x49b40821),o,i,e[a+1],5,-0x9e1da9e),i=v(i,r,n,o,e[a+6],9,-0x3fbf4cc0),o=v(o,i,r,n,e[a+11],14,0x265e5a51),n=v(n,o,i,r,e[a+0],20,-0x16493856),r=v(r,n,o,i,e[a+5],5,-0x29d0efa3),i=v(i,r,n,o,e[a+10],9,0x2441453),o=v(o,i,r,n,e[a+15],14,-0x275e197f),n=v(n,o,i,r,e[a+4],20,-0x182c0438),r=v(r,n,o,i,e[a+9],5,0x21e1cde6),i=v(i,r,n,o,e[a+14],9,-0x3cc8f82a),o=v(o,i,r,n,e[a+3],14,-0xb2af279),n=v(n,o,i,r,e[a+8],20,0x455a14ed),r=v(r,n,o,i,e[a+13],5,-0x561c16fb),i=v(i,r,n,o,e[a+2],9,-0x3105c08),o=v(o,i,r,n,e[a+7],14,0x676f02d9),r=g(r,n=v(n,o,i,r,e[a+12],20,-0x72d5b376),o,i,e[a+5],4,-378558),i=g(i,r,n,o,e[a+8],11,-0x788e097f),o=g(o,i,r,n,e[a+11],16,0x6d9d6122),n=g(n,o,i,r,e[a+14],23,-0x21ac7f4),r=g(r,n,o,i,e[a+1],4,-0x5b4115bc),i=g(i,r,n,o,e[a+4],11,0x4bdecfa9),o=g(o,i,r,n,e[a+7],16,-0x944b4a0),n=g(n,o,i,r,e[a+10],23,-0x41404390),r=g(r,n,o,i,e[a+13],4,0x289b7ec6),i=g(i,r,n,o,e[a+0],11,-0x155ed806),o=g(o,i,r,n,e[a+3],16,-0x2b10cf7b),n=g(n,o,i,r,e[a+6],23,0x4881d05),r=g(r,n,o,i,e[a+9],4,-0x262b2fc7),i=g(i,r,n,o,e[a+12],11,-0x1924661b),o=g(o,i,r,n,e[a+15],16,0x1fa27cf8),r=m(r,n=g(n,o,i,r,e[a+2],23,-0x3b53a99b),o,i,e[a+0],6,-0xbd6ddbc),i=m(i,r,n,o,e[a+7],10,0x432aff97),o=m(o,i,r,n,e[a+14],15,-0x546bdc59),n=m(n,o,i,r,e[a+5],21,-0x36c5fc7),r=m(r,n,o,i,e[a+12],6,0x655b59c3),i=m(i,r,n,o,e[a+3],10,-0x70f3336e),o=m(o,i,r,n,e[a+10],15,-1051523),n=m(n,o,i,r,e[a+1],21,-0x7a7ba22f),r=m(r,n,o,i,e[a+8],6,0x6fa87e4f),i=m(i,r,n,o,e[a+15],10,-0x1d31920),o=m(o,i,r,n,e[a+6],15,-0x5cfebcec),n=m(n,o,i,r,e[a+13],21,0x4e0811a1),r=m(r,n,o,i,e[a+4],6,-0x8ac817e),i=m(i,r,n,o,e[a+11],10,-0x42c50dcb),o=m(o,i,r,n,e[a+2],15,0x2ad7d2bb),n=m(n,o,i,r,e[a+9],21,-0x14792c6f),r=b(r,l),n=b(n,s),o=b(o,c),i=b(i,u)}return[r,n,o,i]}function h(e,t,r,n,o,i){return b((t=b(b(t,e),b(n,i)))<<o|t>>>32-o,r)}function f(e,t,r,n,o,i,a){return h(t&r|~t&n,e,t,o,i,a)}function v(e,t,r,n,o,i,a){return h(t&n|r&~n,e,t,o,i,a)}function g(e,t,r,n,o,i,a){return h(t^r^n,e,t,o,i,a)}function m(e,t,r,n,o,i,a){return h(r^(t|~n),e,t,o,i,a)}function b(e,t){var r=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(r>>16)<<16|65535&r}t.exports=function(e){return d.hash(e,p,16)}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/md5.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],7:[function(e,t,r){(function(e,r,n,o,i,a,l,s,c){t.exports=function(e){for(var t,r=Array(e),n=0;n<e;n++)0==(3&n)&&(t=0x100000000*Math.random()),r[n]=t>>>((3&n)<<3)&255;return r}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/rng.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{buffer:3,lYpoI2:11}],8:[function(e,t,r){(function(r,n,o,i,a,l,s,c,u){var d=e("./helpers");function p(e,t){e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var r,n,o,i=Array(80),a=0x67452301,l=-0x10325477,s=-0x67452302,c=0x10325476,u=-0x3c2d1e10,d=0;d<e.length;d+=16){for(var p=a,v=l,g=s,m=c,b=u,_=0;_<80;_++){i[_]=_<16?e[d+_]:f(i[_-3]^i[_-8]^i[_-14]^i[_-16],1);var k=h(h(f(a,5),(k=l,n=s,o=c,(r=_)<20?k&n|~k&o:!(r<40)&&r<60?k&n|k&o|n&o:k^n^o)),h(h(u,i[_]),(r=_)<20?0x5a827999:r<40?0x6ed9eba1:r<60?-0x70e44324:-0x359d3e2a)),u=c,c=s,s=f(l,30),l=a,a=k}a=h(a,p),l=h(l,v),s=h(s,g),c=h(c,m),u=h(u,b)}return[a,l,s,c,u]}function h(e,t){var r=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(r>>16)<<16|65535&r}function f(e,t){return e<<t|e>>>32-t}t.exports=function(e){return d.hash(e,p,20,!0)}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/sha.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],9:[function(e,t,r){(function(r,n,o,i,a,l,s,c,u){function d(e,t){var r=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(r>>16)<<16|65535&r}function p(e,t){var r,n=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],o=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19],i=Array(64);e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var a,l,s=0;s<e.length;s+=16){for(var c=o[0],u=o[1],p=o[2],h=o[3],g=o[4],m=o[5],b=o[6],_=o[7],k=0;k<64;k++)i[k]=k<16?e[k+s]:d(d(d(f(l=i[k-2],17)^f(l,19)^v(l,10),i[k-7]),f(l=i[k-15],7)^f(l,18)^v(l,3)),i[k-16]),r=d(d(d(d(_,f(l=g,6)^f(l,11)^f(l,25)),g&m^~g&b),n[k]),i[k]),a=d(f(a=c,2)^f(a,13)^f(a,22),c&u^c&p^u&p),_=b,b=m,m=g,g=d(h,r),h=p,p=u,u=c,c=d(r,a);o[0]=d(c,o[0]),o[1]=d(u,o[1]),o[2]=d(p,o[2]),o[3]=d(h,o[3]),o[4]=d(g,o[4]),o[5]=d(m,o[5]),o[6]=d(b,o[6]),o[7]=d(_,o[7])}return o}var h=e("./helpers"),f=function(e,t){return e>>>t|e<<32-t},v=function(e,t){return e>>>t};t.exports=function(e){return h.hash(e,p,32,!0)}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/sha256.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],10:[function(e,t,r){(function(e,t,n,o,i,a,l,s,c){r.read=function(e,t,r,n,o){var i,a,l=8*o-n-1,s=(1<<l)-1,c=s>>1,u=-7,d=r?o-1:0,p=r?-1:1,o=e[t+d];for(d+=p,i=o&(1<<-u)-1,o>>=-u,u+=l;0<u;i=256*i+e[t+d],d+=p,u-=8);for(a=i&(1<<-u)-1,i>>=-u,u+=n;0<u;a=256*a+e[t+d],d+=p,u-=8);if(0===i)i=1-c;else{if(i===s)return a?0/0:1/0*(o?-1:1);a+=Math.pow(2,n),i-=c}return(o?-1:1)*a*Math.pow(2,i-n)},r.write=function(e,t,r,n,o,i){var a,l,s=8*i-o-1,c=(1<<s)-1,u=c>>1,d=5960464477539062e-23*(23===o),p=n?0:i-1,h=n?1:-1,i=+(t<0||0===t&&1/t<0);for(isNaN(t=Math.abs(t))||1/0===t?(l=+!!isNaN(t),a=c):(a=Math.floor(Math.log(t)/Math.LN2),t*(n=Math.pow(2,-a))<1&&(a--,n*=2),2<=(t+=1<=a+u?d/n:d*Math.pow(2,1-u))*n&&(a++,n/=2),c<=a+u?(l=0,a=c):1<=a+u?(l=(t*n-1)*Math.pow(2,o),a+=u):(l=t*Math.pow(2,u-1)*Math.pow(2,o),a=0));8<=o;e[r+p]=255&l,p+=h,l/=256,o-=8);for(a=a<<o|l,s+=o;0<s;e[r+p]=255&a,p+=h,a/=256,s-=8);e[r+p-h]|=128*i}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/ieee754/index.js","/node_modules/gulp-browserify/node_modules/ieee754")},{buffer:3,lYpoI2:11}],11:[function(e,t,r){(function(e,r,n,o,i,a,l,s,c){var u,d,p;function h(){}(e=t.exports={}).nextTick=(d="u">typeof window&&window.setImmediate,p="u">typeof window&&window.postMessage&&window.addEventListener,d?function(e){return window.setImmediate(e)}:p?(u=[],window.addEventListener("message",function(e){var t=e.source;t!==window&&null!==t||"process-tick"!==e.data||(e.stopPropagation(),0<u.length&&u.shift()())},!0),function(e){u.push(e),window.postMessage("process-tick","*")}):function(e){setTimeout(e,0)}),e.title="browser",e.browser=!0,e.env={},e.argv=[],e.on=h,e.addListener=h,e.once=h,e.off=h,e.removeListener=h,e.removeAllListeners=h,e.emit=h,e.binding=function(e){throw Error("process.binding is not supported")},e.cwd=function(){return"/"},e.chdir=function(e){throw Error("process.chdir is not supported")}}).call(this,e("lYpoI2"),"u">typeof self?self:"u">typeof window?window:{},e("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/process/browser.js","/node_modules/gulp-browserify/node_modules/process")},{buffer:3,lYpoI2:11}]},{},[1])(1)},52397,78878,29439,e=>{"use strict";let t,r,n,o,i,a,l,s;var c,u,d,p,h,f,v,g,m,b,_,k,x,y,w,I,S,z,j,E,C,M,A,P,O,T,D,L,F,$,B,N,R,W,H,q,X,V,U,G,Z,Y,K,J,Q,ee,et,er,en,eo,ei,ea,el,es,ec,eu,ed,ep,eh,ef,ev,eg,em,eb,e_,ek,ex,ey,ew,eI,eS,ez,ej,eE,eC,eM,eA,eP,eO,eT,eD,eL,eF,e$,eB,eN,eR,eW,eH,eq,eX,eV,eU,eG,eZ,eY,eK,eJ,eQ,e0,e1,e2,e4,e3,e5,e6,e8,e9,e7,te,tt,tr,tn,to,ti,ta,tl,ts,tc,tu,td,tp,th,tf,tv,tg,tm,tb,t_,tk,tx,ty,tw,tI,tS,tz,tj,tE,tC,tM,tA,tP,tO,tT,tD,tL,tF,t$,tB,tN,tR,tW,tH,tq,tX,tV,tU,tG,tZ,tY,tK,tJ,tQ,t0,t1,t2,t4,t3,t5,t6,t8,t9,t7,re,rt,rr,rn,ro,ri,ra,rl,rs,rc,ru,rd,rp,rh,rf,rv,rg,rm=e.i(43476),rb=e.i(71645),r_=e.i(89600),rk=e.i(36329),rx=e.i(6530),ry=e.i(71146),rw=e.i(9957),rI=e.i(96568);(0,rI.$)();var rS=!1;(0,rI.$)(),(0,rI.$)(),(0,rI.$)(),(0,rI.$)(),(0,rI.$)(),(0,rI.$)();var rz=new Set(["zone","allow","disallow","style","minEmptyHeight","className","collisionAxis","ref","as","content","config","metadata","fieldTransforms"]),rj=new Set(["children","dangerouslySetInnerHTML"]),rE=e=>{let t=Object.create(null),r=Object.create(null),n=Object.create(null);for(let o of Object.keys(e))rj.has(o)?(console.warn("The following prop is not supported by Puck DropZones or slots and will not be forwarded to the `as` element:",o),n[o]=e[o]):rz.has(o)?t[o]=e[o]:r[o]=e[o];return{props:t,forwardableProps:r,nonForwardableProps:n}};function rC(e,t,r){let n={};return Object.keys(e).forEach(o=>{n[o]=n=>{var{parentId:i}=n,a=(0,rI.H)(n,["parentId"]);let l=a.propPath.replace(/\[\d+\]/g,"[*]"),s=(null==t?void 0:t[a.propPath])||(null==t?void 0:t[l])||r||!1,c=e[o];return null==c?void 0:c((0,rI.s)((0,rI.X)({},a),{field:a.field,isReadOnly:s,componentId:i}))}}),n}(0,rI.$)(),(0,rI.$)(),(0,rI.$)(),(0,rI.$)();var rM=(e,t=e)=>({slot:({value:r,propName:n,field:o,isReadOnly:i})=>{let a=i?t:e;return e=>a((0,rI.s)((0,rI.X)({allow:(null==o?void 0:o.type)==="slot"?o.allow:[],disallow:(null==o?void 0:o.type)==="slot"?o.disallow:[]},e),{zone:n,content:r}))}});(0,rI.$)(),(0,rI.$)();var rA=(0,ry.f)("RichTextEditor",rk.f);function rP({content:e}){return(0,rm.jsx)("div",{className:rA(),children:(0,rm.jsx)("div",{className:"rich-text",dangerouslySetInnerHTML:{__html:e}})})}(0,rI.$)();var rO=(e,t,r)=>{if(!e)return null;if(0===t.length)return r(e);let[n,...o]=t;return Array.isArray(e)?e.map(e=>rO(e,t,r)):(0,rI.s)((0,rI.X)({},e),{[n]:rO(e[n],o,r)})},rT=(0,rb.lazy)(()=>e.A(19373).then(e=>({default:e.RichTextRender}))),rD={},rL=function(e,t,r,n){var o,i,a,l,s;let c,u,d,p,h=(a=(0,rI.X)((0,rI.X)({},rM(r)),n),l=void 0,c=(0,rb.useMemo)(()=>rC(a,l,!0),[a,l,!0]),u=(0,rb.useMemo)(()=>(0,rw.t)(t,c,e).props,[e,t,c]),(0,rb.useMemo)(()=>(0,rI.X)((0,rI.X)({},t.props),u),[t.props,u])),f=(s="type"in t&&"root"!==t.type?(null==(i=e.components[t.type])?void 0:i.fields)||rD:null==(o=e.root)?void 0:o.fields,d=(e,t=[])=>{if(!e)return[];let r=[];for(let[o,i]of Object.entries(e)){if(null==n?void 0:n[i.type])continue;let e=[...t,o];"richtext"===i.type&&r.push({path:e,field:i}),"array"===i.type&&"arrayFields"in i&&r.push(...d(i.arrayFields,e)),"object"===i.type&&"objectFields"in i&&r.push(...d(i.objectFields,e))}return r},p=(0,rb.useMemo)(()=>d(s),[s,n]),(0,rb.useMemo)(()=>{if(!(null==p?void 0:p.length))return{};let e=(0,rI.X)({},h);for(let{path:t,field:r}of p)e=rO(e,t,e=>(0,rm.jsx)(rb.Suspense,{fallback:(0,rm.jsx)(rP,{content:e}),children:(0,rm.jsx)(rT,{content:e,field:r})},t.join(".")));return e},[p,h,s]));return(0,rI.X)((0,rI.X)({},h),f)};(0,rI.$)();var rF=e=>(0,rm.jsx)(rB,(0,rI.X)({},e)),r$=({config:e,item:t,metadata:r,fieldTransforms:n})=>{let o=e.components[t.type],i=rL(e,t,t=>(0,rm.jsx)(rF,(0,rI.s)((0,rI.X)({},t),{config:e,metadata:r,fieldTransforms:n})),n);return(0,rm.jsx)(o.render,(0,rI.s)((0,rI.X)({},i),{puck:(0,rI.s)((0,rI.X)({},i.puck),{metadata:r||{}})}))},rB=(0,rb.forwardRef)(function(e,t){let{props:{className:r,style:n,content:o,config:i,metadata:a,as:l,fieldTransforms:s},forwardableProps:c}=rE(e);return(0,rm.jsx)(null!=l?l:"div",(0,rI.s)((0,rI.X)({},c),{className:r,style:n,ref:t,children:o.map(e=>i.components[e.type]?(0,rm.jsx)(r$,{config:i,item:e,metadata:a,fieldTransforms:s},e.props.id):null)}))}),rN=e.i(45703),rR=e.i(64926),rW=e.i(43897),rH=rI,rq=rm;let rX=(e,t)=>{let r=e instanceof Map?e:new Map(e.entries()),n=t instanceof Map?t:new Map(t.entries());if(r.size!==n.size)return!1;for(let[e,t]of r)if(!n.has(e)||!Object.is(t,n.get(e)))return!1;return!0};function rV(e){let t=rb.default.useRef(void 0);return r=>{let n=e(r);return!function(e,t){if(Object.is(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t))return!1;if(Symbol.iterator in e&&Symbol.iterator in t){if("entries"in e&&"entries"in t)return rX(e,t);let r=e[Symbol.iterator](),n=t[Symbol.iterator](),o=r.next(),i=n.next();for(;!o.done&&!i.done;){if(!Object.is(o.value,i.value))return!1;o=r.next(),i=n.next()}return!!o.done&&!!i.done}return rX({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}(t.current,n)?t.current=n:t.current}}var rU=e.i(8155),rG=e.i(68834),rZ=e.i(79473),rY=Symbol.for("preact-signals");function rK(){if(r4>1)r4--;else{var e,t=!1,r=r8;for(r8=void 0;void 0!==r;){var n=r.S;if(n.v===r.v)for(var o=n.t;void 0!==o;o=o.x)o.i===r.i&&(o.i=n.i);r=r.o}for(;void 0!==r2;){var i=r2;for(r2=void 0,r3++;void 0!==i;){var a=i.u;if(i.u=void 0,i.f&=-3,!(8&i.f)&&nr(i))try{i.c()}catch(r){t||(e=r,t=!0)}i=a}}if(r3=0,r4--,t)throw e}}function rJ(e){if(r4>0)return e();r6=++r5,r4++;try{return e()}finally{rK()}}var rQ,r0=void 0;function r1(e){var t=r0,r=rQ;r0=void 0,rQ=void 0;try{return e()}finally{r0=t,rQ=r}}var r2=void 0,r4=0,r3=0,r5=0,r6=0,r8=void 0,r9=0;function r7(e){if(void 0!==r0){var t=e.n;if(void 0===t||t.t!==r0)return t={i:0,S:e,p:r0.s,n:void 0,t:r0,e:void 0,x:void 0,r:t},void 0!==r0.s&&(r0.s.n=t),r0.s=t,e.n=t,32&r0.f&&e.S(t),t;if(-1===t.i)return t.i=0,void 0!==t.n&&(t.n.p=t.p,void 0!==t.p&&(t.p.n=t.n),t.p=r0.s,t.n=void 0,r0.s.n=t,r0.s=t),t}}function ne(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=null==t?void 0:t.watched,this.Z=null==t?void 0:t.unwatched,this.name=null==t?void 0:t.name}function nt(e,t){return new ne(e,t)}function nr(e){for(var t=e.s;void 0!==t;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function nn(e){for(var t=e.s;void 0!==t;t=t.n){var r=t.S.n;if(void 0!==r&&(t.r=r),t.S.n=t,t.i=-1,void 0===t.n){e.s=t;break}}}function no(e){for(var t=e.s,r=void 0;void 0!==t;){var n=t.p;-1===t.i?(t.S.U(t),void 0!==n&&(n.n=t.n),void 0!==t.n&&(t.n.p=n)):r=t,t.S.n=t.r,void 0!==t.r&&(t.r=void 0),t=n}e.s=r}function ni(e,t){ne.call(this,void 0,t),this.x=e,this.s=void 0,this.g=r9-1,this.f=4}function na(e){var t=e.j;if(e.j=void 0,"function"==typeof t){r4++;var r=r0;r0=void 0;try{t()}catch(t){throw e.f&=-2,e.f|=8,nl(e),t}finally{r0=r,rK()}}}function nl(e){for(var t=e.s;void 0!==t;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,na(e)}function ns(e){if(r0!==this)throw Error("Out-of-order effect");no(this),r0=e,this.f&=-2;try{8&this.f&&nl(this)}finally{rK()}}function nc(e,t){this.x=e,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=null==t?void 0:t.name,rQ&&rQ.push(this)}function nu(e,t){var r=new nc(e,t);try{r.c()}catch(e){throw r.d(),e}var n=r.d.bind(r);return n[Symbol.dispose]=n,n}ne.prototype.brand=rY,ne.prototype.h=function(){return!0},ne.prototype.S=function(e){var t=this,r=this.t;r!==e&&void 0===e.e&&(e.x=r,this.t=e,void 0!==r?r.e=e:r1(function(){var e;null==(e=t.W)||e.call(t)}))},ne.prototype.U=function(e){var t=this;if(void 0!==this.t){var r=e.e,n=e.x;void 0!==r&&(r.x=n,e.e=void 0),void 0!==n&&(n.e=r,e.x=void 0),e===this.t&&(this.t=n,void 0===n&&r1(function(){var e;null==(e=t.Z)||e.call(t)}))}},ne.prototype.subscribe=function(e){var t=this;return nu(function(){var r=t.value;r1(function(){return e(r)})},{name:"sub"})},ne.prototype.valueOf=function(){return this.value},ne.prototype.toString=function(){return this.value+""},ne.prototype.toJSON=function(){return this.value},ne.prototype.peek=function(){var e=this;return r1(function(){return e.value})},Object.defineProperty(ne.prototype,"value",{get:function(){var e=r7(this);return void 0!==e&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(r3>100)throw Error("Cycle detected");0!==r4&&0===r3&&this.l!==r6&&(this.l=r6,r8={S:this,v:this.v,i:this.i,o:r8}),this.v=e,this.i++,r9++,r4++;try{for(var t=this.t;void 0!==t;t=t.x)t.t.N()}finally{rK()}}}}),ni.prototype=new ne,ni.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if(32==(36&this.f)||(this.f&=-5,this.g===r9))return!0;if(this.g=r9,this.f|=1,this.i>0&&!nr(this))return this.f&=-2,!0;var e=r0;try{nn(this),r0=this;var t=this.x();(16&this.f||this.v!==t||0===this.i)&&(this.v=t,this.f&=-17,this.i++)}catch(e){this.v=e,this.f|=16,this.i++}return r0=e,no(this),this.f&=-2,!0},ni.prototype.S=function(e){if(void 0===this.t){this.f|=36;for(var t=this.s;void 0!==t;t=t.n)t.S.S(t)}ne.prototype.S.call(this,e)},ni.prototype.U=function(e){if(void 0!==this.t&&(ne.prototype.U.call(this,e),void 0===this.t)){this.f&=-33;for(var t=this.s;void 0!==t;t=t.n)t.S.U(t)}},ni.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;void 0!==e;e=e.x)e.t.N()}},Object.defineProperty(ni.prototype,"value",{get:function(){if(1&this.f)throw Error("Cycle detected");var e=r7(this);if(this.h(),void 0!==e&&(e.i=this.i),16&this.f)throw this.v;return this.v}}),nc.prototype.c=function(){var e=this.S();try{if(8&this.f||void 0===this.x)return;var t=this.x();"function"==typeof t&&(this.j=t)}finally{e()}},nc.prototype.S=function(){if(1&this.f)throw Error("Cycle detected");this.f|=1,this.f&=-9,na(this),nn(this),r4++;var e=r0;return r0=this,ns.bind(this,e)},nc.prototype.N=function(){2&this.f||(this.f|=2,this.u=r2,r2=this)},nc.prototype.d=function(){this.f|=8,1&this.f||nl(this)},nc.prototype.dispose=function(){this.d()};var nd=Object.create,np=Object.defineProperty,nh=Object.defineProperties,nf=Object.getOwnPropertyDescriptor,nv=Object.getOwnPropertyDescriptors,ng=Object.getOwnPropertySymbols,nm=Object.prototype.hasOwnProperty,nb=Object.prototype.propertyIsEnumerable,n_=e=>{throw TypeError(e)},nk=(e,t,r)=>t in e?np(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,nx=(e,t)=>np(e,"name",{value:t,configurable:!0}),ny=["class","method","getter","setter","accessor","field","value","get","set"],nw=e=>void 0!==e&&"function"!=typeof e?n_("Function expected"):e,nI=(e,t,r,n,o)=>({kind:ny[e],name:t,metadata:n,addInitializer:e=>r._?n_("Already initialized"):o.push(nw(e||null))}),nS=(e,t)=>{let r,n;return nk(t,(r="metadata",(n=Symbol[r])?n:Symbol.for("Symbol."+r)),e[3])},nz=(e,t,r,n)=>{for(var o=0,i=e[t>>1],a=i&&i.length;o<a;o++)1&t?i[o].call(r):n=i[o].call(r,n);return n},nj=(e,t,r,n,o,i)=>{var a,l,s,c,u,d=7&t,p=!!(8&t),h=!!(16&t),f=d>3?e.length+1:d?p?1:2:0,v=ny[d+5],g=d>3&&(e[f-1]=[]),m=e[f]||(e[f]=[]),b=d&&(h||p||(o=o.prototype),d<5&&(d>3||!h)&&nf(d<4?o:{get[r](){return nM(this,i)},set[r](e){return nP(this,i,e)}},r));d?h&&d<4&&nx(i,(d>2?"set ":d>1?"get ":"")+r):nx(o,r);for(var _=n.length-1;_>=0;_--)c=nI(d,r,s={},e[3],m),d&&(c.static=p,c.private=h,u=c.access={has:h?e=>nC(o,e):e=>r in e},3^d&&(u.get=h?e=>(1^d?nM:nO)(e,o,4^d?i:b.get):e=>e[r]),d>2&&(u.set=h?(e,t)=>nP(e,o,t,4^d?i:b.set):(e,t)=>e[r]=t)),l=(0,n[_])(d?d<4?h?i:b[v]:d>4?void 0:{get:b.get,set:b.set}:o,c),s._=1,4^d||void 0===l?nw(l)&&(d>4?g.unshift(l):d?h?i=l:b[v]=l:o=l):"object"!=typeof l||null===l?n_("Object expected"):(nw(a=l.get)&&(b.get=a),nw(a=l.set)&&(b.set=a),nw(a=l.init)&&g.unshift(a));return d||nS(e,o),b&&np(o,r,b),h?4^d?i:b:o},nE=(e,t,r)=>t.has(e)||n_("Cannot "+r),nC=(e,t)=>Object(t)!==t?n_('Cannot use the "in" operator on this value'):e.has(t),nM=(e,t,r)=>(nE(e,t,"read from private field"),r?r.call(e):t.get(e)),nA=(e,t,r)=>t.has(e)?n_("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),nP=(e,t,r,n)=>(nE(e,t,"write to private field"),n?n.call(e,r):t.set(e,r),r),nO=(e,t,r)=>(nE(e,t,"access private method"),r);function nT(e,t){if(t){let r;return new ni(()=>{let n=e();return n&&r&&t(r,n)?r:(r=n,n)},void 0)}return new ni(e,void 0)}function nD(e,t){if(Object.is(e,t))return!0;if(null===e||null===t)return!1;if("function"==typeof e&&"function"==typeof t)return e===t;if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let r of e)if(!t.has(r))return!1;return!0}if(Array.isArray(e))return!!Array.isArray(t)&&e.length===t.length&&!e.some((e,r)=>!nD(e,t[r]));if("object"==typeof e&&"object"==typeof t){let r=Object.keys(e),n=Object.keys(t);return r.length===n.length&&!r.some(r=>!nD(e[r],t[r]))}return!1}function nL({get:e},t){return{init:e=>nt(e),get(){return e.call(this).value},set(t){let r=e.call(this);r.peek()!==t&&(r.value=t)}}}function nF(e,t){let r=new WeakMap;return function(){let t=r.get(this);return t||(t=nT(e.bind(this)),r.set(this,t)),t.value}}function n$(e=!0){return function(t,r){r.addInitializer(function(){let t="field"===r.kind||r.static?this:Object.getPrototypeOf(this),n=Object.getOwnPropertyDescriptor(t,r.name);n&&Object.defineProperty(t,r.name,nh(((e,t)=>{for(var r in t||(t={}))nm.call(t,r)&&nk(e,r,t[r]);if(ng)for(var r of ng(t))nb.call(t,r)&&nk(e,r,t[r]);return e})({},n),nv({enumerable:e})))})}}function nB(...e){let t=e.map(e=>nu(e));return()=>t.forEach(e=>e())}I=[nL],w=[nL],y=[nL],x=[n$()],k=[n$()],_=[n$()];var nN=class{constructor(e,t=Object.is){this.defaultValue=e,this.equals=t,nz(S,5,this),nA(this,M),nA(this,z,nz(S,8,this)),nz(S,11,this),nA(this,A,nz(S,12,this)),nz(S,15,this),nA(this,D,nz(S,16,this)),nz(S,19,this),this.reset=this.reset.bind(this),this.reset()}get current(){return nM(this,M,F)}get initial(){return nM(this,M,E)}get previous(){return nM(this,M,O)}set current(e){let t=r1(()=>nM(this,M,F));e&&t&&this.equals(t,e)||rJ(()=>{nM(this,M,E)||nP(this,M,e,C),nP(this,M,t,T),nP(this,M,e,$)})}reset(e=this.defaultValue){rJ(()=>{nP(this,M,void 0,T),nP(this,M,e,C),nP(this,M,e,$)})}};function nR(e){return r1(()=>{let t={};for(let r in e)t[r]=e[r];return t})}S=[,,,nd(null)],z=new WeakMap,M=new WeakSet,A=new WeakMap,D=new WeakMap,E=(j=nj(S,20,"#initial",I,M,z)).get,C=j.set,O=(P=nj(S,20,"#previous",w,M,A)).get,T=P.set,F=(L=nj(S,20,"#current",y,M,D)).get,$=L.set,nj(S,2,"current",x,nN),nj(S,2,"initial",k,nN),nj(S,2,"previous",_,nN),nS(S,nN);var nW=class{constructor(){nA(this,B,new WeakMap)}get(e,t){var r;return e?null==(r=nM(this,B).get(e))?void 0:r.get(t):void 0}set(e,t,r){var n;if(e)return nM(this,B).has(e)||nM(this,B).set(e,new Map),null==(n=nM(this,B).get(e))?void 0:n.set(t,r)}clear(e){var t;return e?null==(t=nM(this,B).get(e))?void 0:t.clear():void 0}};B=new WeakMap;var nH=Object.create,nq=Object.defineProperty,nX=Object.getOwnPropertyDescriptor,nV=Object.getOwnPropertySymbols,nU=Object.prototype.hasOwnProperty,nG=Object.prototype.propertyIsEnumerable,nZ=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),nY=e=>{throw TypeError(e)},nK=Math.pow,nJ=(e,t,r)=>t in e?nq(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,nQ=(e,t)=>nq(e,"name",{value:t,configurable:!0}),n0=["class","method","getter","setter","accessor","field","value","get","set"],n1=e=>void 0!==e&&"function"!=typeof e?nY("Function expected"):e,n2=(e,t,r,n,o)=>({kind:n0[e],name:t,metadata:n,addInitializer:e=>r._?nY("Already initialized"):o.push(n1(e||null))}),n4=(e,t)=>nJ(t,nZ("metadata"),e[3]),n3=(e,t,r,n,o,i)=>{var a,l,s,c,u,d=7&t,p=!!(8&t),h=!!(16&t),f=d>3?e.length+1:d?p?1:2:0,v=n0[d+5],g=d>3&&(e[f-1]=[]),m=e[f]||(e[f]=[]),b=d&&(h||p||(o=o.prototype),d<5&&(d>3||!h)&&nX(d<4?o:{get[r](){return n8(this,i)},set[r](e){return n9(this,i,e)}},r));d?h&&d<4&&nQ(i,(d>2?"set ":d>1?"get ":"")+r):nQ(o,r);for(var _=n.length-1;_>=0;_--)c=n2(d,r,s={},e[3],m),d&&(c.static=p,c.private=h,u=c.access={has:h?e=>n6(o,e):e=>r in e},3^d&&(u.get=h?e=>(1^d?n8:n7)(e,o,4^d?i:b.get):e=>e[r]),d>2&&(u.set=h?(e,t)=>n9(e,o,t,4^d?i:b.set):(e,t)=>e[r]=t)),l=(0,n[_])(d?d<4?h?i:b[v]:d>4?void 0:{get:b.get,set:b.set}:o,c),s._=1,4^d||void 0===l?n1(l)&&(d>4?g.unshift(l):d?h?i=l:b[v]=l:o=l):"object"!=typeof l||null===l?nY("Object expected"):(n1(a=l.get)&&(b.get=a),n1(a=l.set)&&(b.set=a),n1(a=l.init)&&g.unshift(a));return d||n4(e,o),b&&nq(o,r,b),h?4^d?i:b:o},n5=(e,t,r)=>t.has(e)||nY("Cannot "+r),n6=(e,t)=>Object(t)!==t?nY('Cannot use the "in" operator on this value'):e.has(t),n8=(e,t,r)=>(n5(e,t,"read from private field"),r?r.call(e):t.get(e)),n9=(e,t,r,n)=>(n5(e,t,"write to private field"),n?n.call(e,r):t.set(e,r),r),n7=(e,t,r)=>(n5(e,t,"access private method"),r),oe=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,r){return new e(t.x-r.x,t.y-r.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:r}){return new e(t,r)}},ot=class e{constructor(e,t,r,n){this.left=e,this.top=t,this.width=r,this.height=n,this.scale={x:1,y:1}}get inverseScale(){return{x:1/this.scale.x,y:1/this.scale.y}}translate(t,r){let{top:n,left:o,width:i,height:a,scale:l}=this,s=new e(o+t,n+r,i,a);return s.scale=((e,t)=>{for(var r in t||(t={}))nU.call(t,r)&&nJ(e,r,t[r]);if(nV)for(var r of nV(t))nG.call(t,r)&&nJ(e,r,t[r]);return e})({},l),s}get boundingRectangle(){let{width:e,height:t,left:r,top:n,right:o,bottom:i}=this;return{width:e,height:t,left:r,top:n,right:o,bottom:i}}get center(){let{left:e,top:t,right:r,bottom:n}=this;return new oe((e+r)/2,(t+n)/2)}get area(){let{width:e,height:t}=this;return e*t}equals(t){if(!(t instanceof e))return!1;let{left:r,top:n,width:o,height:i}=this;return r===t.left&&n===t.top&&o===t.width&&i===t.height}containsPoint(e){let{top:t,left:r,bottom:n,right:o}=this;return t<=e.y&&e.y<=n&&r<=e.x&&e.x<=o}intersectionArea(t){var r,n;let o,i,a,l;return t instanceof e?(r=this,o=Math.max((n=t).top,r.top),i=Math.max(n.left,r.left),a=Math.min(n.left+n.width,r.left+r.width),l=Math.min(n.top+n.height,r.top+r.height),i<a&&o<l?(a-i)*(l-o):0):0}intersectionRatio(e){let{area:t}=this,r=this.intersectionArea(e);return r/(e.area+t-r)}get bottom(){let{top:e,height:t}=this;return e+t}get right(){let{left:e,width:t}=this;return e+t}get aspectRatio(){let{width:e,height:t}=this;return e/t}get corners(){return[{x:this.left,y:this.top},{x:this.right,y:this.top},{x:this.left,y:this.bottom},{x:this.right,y:this.bottom}]}static from({top:t,left:r,width:n,height:o}){return new e(r,t,n,o)}static delta(e,t,r={x:"center",y:"center"}){let n=(e,t)=>{let n=r[t],o="x"===t?e.left:e.top,i="x"===t?e.width:e.height;return"start"==n?o:"end"==n?o+i:o+i/2};return oe.delta({x:n(e,"x"),y:n(e,"y")},{x:n(t,"x"),y:n(t,"y")})}static intersectionRatio(t,r){return e.from(t).intersectionRatio(e.from(r))}},or=class extends(W=nN,R=[nF],N=[nF],W){constructor(e){let t;super(oe.from(e),(e,t)=>oe.equals(e,t)),((e,t)=>{for(var r=0,n=e[2],o=n&&n.length;r<o;r++)n[r].call(t)})(q,this),(t=H).has(this)?nY("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(this):t.set(this,0),this.velocity={x:0,y:0}}get delta(){return oe.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let r={x:e.x-t.x,y:e.y-t.y};return r.x||r.y?Math.abs(r.x)>Math.abs(r.y)?r.x>0?"right":"left":r.y>0?"down":"up":null}get current(){return super.current}set current(e){let{current:t}=this,r=oe.from(e),n={x:r.x-t.x,y:r.y-t.y},o=Date.now(),i=o-n8(this,H),a=e=>Math.round(e/i*100);rJ(()=>{n9(this,H,o),this.velocity={x:a(n.x),y:a(n.y)},super.current=r})}reset(e=this.defaultValue){super.reset(oe.from(e)),this.velocity={x:0,y:0}}};function on({x:e,y:t},r){let n=Math.abs(e),o=Math.abs(t);return"number"==typeof r?Math.sqrt(nK(n,2)+nK(o,2))>r:"x"in r&&"y"in r?n>r.x&&o>r.y:"x"in r?n>r.x:"y"in r&&o>r.y}q=[,,,nH(null!=(c=null==W?void 0:W[nZ("metadata")])?c:null)],H=new WeakMap,n3(q,2,"delta",R,or),n3(q,2,"direction",N,or),n4(q,or);var oo=((u=oo||{}).Horizontal="x",u.Vertical="y",u),oi=Object.values(oo),oa=Object.create,ol=Object.defineProperty,os=Object.defineProperties,oc=Object.getOwnPropertyDescriptor,ou=Object.getOwnPropertyDescriptors,od=Object.getOwnPropertySymbols,op=Object.prototype.hasOwnProperty,oh=Object.prototype.propertyIsEnumerable,of=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),ov=e=>{throw TypeError(e)},og=(e,t,r)=>t in e?ol(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,om=(e,t)=>{for(var r in t||(t={}))op.call(t,r)&&og(e,r,t[r]);if(od)for(var r of od(t))oh.call(t,r)&&og(e,r,t[r]);return e},ob=(e,t)=>os(e,ou(t)),o_=(e,t)=>ol(e,"name",{value:t,configurable:!0}),ok=(e,t)=>{var r={};for(var n in e)op.call(e,n)&&0>t.indexOf(n)&&(r[n]=e[n]);if(null!=e&&od)for(var n of od(e))0>t.indexOf(n)&&oh.call(e,n)&&(r[n]=e[n]);return r},ox=e=>{var t;return[,,,oa(null!=(t=null==e?void 0:e[of("metadata")])?t:null)]},oy=["class","method","getter","setter","accessor","field","value","get","set"],ow=e=>void 0!==e&&"function"!=typeof e?ov("Function expected"):e,oI=(e,t,r,n,o)=>({kind:oy[e],name:t,metadata:n,addInitializer:e=>r._?ov("Already initialized"):o.push(ow(e||null))}),oS=(e,t)=>og(t,of("metadata"),e[3]),oz=(e,t,r,n)=>{for(var o=0,i=e[t>>1],a=i&&i.length;o<a;o++)1&t?i[o].call(r):n=i[o].call(r,n);return n},oj=(e,t,r,n,o,i)=>{var a,l,s,c,u,d=7&t,p=!!(8&t),h=!!(16&t),f=d>3?e.length+1:d?p?1:2:0,v=oy[d+5],g=d>3&&(e[f-1]=[]),m=e[f]||(e[f]=[]),b=d&&(h||p||(o=o.prototype),d<5&&(d>3||!h)&&oc(d<4?o:{get[r](){return oM(this,i)},set[r](e){return oP(this,i,e)}},r));d?h&&d<4&&o_(i,(d>2?"set ":d>1?"get ":"")+r):o_(o,r);for(var _=n.length-1;_>=0;_--)c=oI(d,r,s={},e[3],m),d&&(c.static=p,c.private=h,u=c.access={has:h?e=>oC(o,e):e=>r in e},3^d&&(u.get=h?e=>(1^d?oM:oO)(e,o,4^d?i:b.get):e=>e[r]),d>2&&(u.set=h?(e,t)=>oP(e,o,t,4^d?i:b.set):(e,t)=>e[r]=t)),l=(0,n[_])(d?d<4?h?i:b[v]:d>4?void 0:{get:b.get,set:b.set}:o,c),s._=1,4^d||void 0===l?ow(l)&&(d>4?g.unshift(l):d?h?i=l:b[v]=l:o=l):"object"!=typeof l||null===l?ov("Object expected"):(ow(a=l.get)&&(b.get=a),ow(a=l.set)&&(b.set=a),ow(a=l.init)&&g.unshift(a));return d||oS(e,o),b&&ol(o,r,b),h?4^d?i:b:o},oE=(e,t,r)=>t.has(e)||ov("Cannot "+r),oC=(e,t)=>Object(t)!==t?ov('Cannot use the "in" operator on this value'):e.has(t),oM=(e,t,r)=>(oE(e,t,"read from private field"),r?r.call(e):t.get(e)),oA=(e,t,r)=>t.has(e)?ov("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),oP=(e,t,r,n)=>(oE(e,t,"write to private field"),n?n.call(e,r):t.set(e,r),r),oO=(e,t,r)=>(oE(e,t,"access private method"),r);function oT(e,t){return{plugin:e,options:t}}function oD(e){return t=>oT(e,t)}function oL(e){return"function"==typeof e?{plugin:e,options:void 0}:e}X=[nL];var oF=class{constructor(e,t){this.manager=e,this.options=t,oA(this,U,oz(V,8,this,!1)),oz(V,11,this),oA(this,G,new Set)}enable(){this.disabled=!1}disable(){this.disabled=!0}isDisabled(){return r1(()=>this.disabled)}configure(e){this.options=e}registerEffect(e){let t=nu(e.bind(this));return oM(this,G).add(t),t}destroy(){oM(this,G).forEach(e=>e())}static configure(e){return oT(this,e)}};V=ox(null),U=new WeakMap,G=new WeakMap,oj(V,4,"disabled",X,oF,U),oS(V,oF);var o$=class extends oF{},oB=class{constructor(e){this.manager=e,this.instances=new Map,oA(this,Z,[])}get values(){return Array.from(this.instances.values())}set values(e){let t=e.map(oL).reduce((e,t)=>{let r=e.find(({plugin:e})=>e===t.plugin);return r?(r.options=t.options,e):[...e,t]},[]),r=t.map(({plugin:e})=>e);for(let e of oM(this,Z))if(!r.includes(e)){if(e.prototype instanceof o$)continue;this.unregister(e)}for(let{plugin:e,options:r}of t)this.register(e,r);oP(this,Z,r)}get(e){return this.instances.get(e)}register(e,t){let r=this.instances.get(e);if(r)return r.options!==t&&(r.options=t),r;let n=new e(this.manager,t);return this.instances.set(e,n),n}unregister(e){let t=this.instances.get(e);t&&(t.destroy(),this.instances.delete(e))}destroy(){for(let e of this.instances.values())e.destroy();this.instances.clear()}};function oN(e,t){return e.priority===t.priority?e.type===t.type?t.value-e.value:t.type-e.type:t.priority-e.priority}Z=new WeakMap;var oR=[],oW=class extends oF{constructor(e){super(e),oA(this,Y),oA(this,K),this.computeCollisions=this.computeCollisions.bind(this),oP(this,K,nt(oR)),this.destroy=nB(()=>{let e=this.computeCollisions(),t=r1(()=>this.manager.dragOperation.position.current);if(e!==oR){let e=oM(this,Y);if(oP(this,Y,t),e&&t.x==e.x&&t.y==e.y)return}else oP(this,Y,void 0);oM(this,K).value=e},()=>{let{dragOperation:e}=this.manager;e.status.initialized&&this.forceUpdate()})}forceUpdate(e=!0){r1(()=>{e?oM(this,K).value=this.computeCollisions():oP(this,Y,void 0)})}computeCollisions(e,t){let{registry:r,dragOperation:n}=this.manager,{source:o,shape:i,status:a}=n;if(!a.initialized||!i)return oR;let l=[],s=[];for(let i of null!=e?e:r.droppables){if(i.disabled||o&&!i.accepts(o))continue;let e=null!=t?t:i.collisionDetector;if(!e)continue;s.push(i),i.shape;let r=r1(()=>e({droppable:i,dragOperation:n}));r&&(null!=i.collisionPriority&&(r.priority=i.collisionPriority),l.push(r))}return 0===s.length?oR:(l.sort(oN),l)}get collisions(){return oM(this,K).value}};Y=new WeakMap,K=new WeakMap,ee=[nL],Q=[nL],J=[nL];var oH=class e{constructor(e,t){oA(this,eo,oz(en,8,this)),oz(en,11,this),oA(this,ei),oA(this,ea,oz(en,12,this)),oz(en,15,this),oA(this,el,oz(en,16,this)),oz(en,19,this);let{effects:r,id:n,data:o={},disabled:i=!1,register:a=!0}=e,l=n;oP(this,ei,nt(n)),this.manager=t,this.data=o,this.disabled=i,this.effects=()=>{var e;return[()=>{let{id:e,manager:t}=this;if(e!==l)return l=e,null==t||t.registry.register(this),()=>null==t?void 0:t.registry.unregister(this)},...null!=(e=null==r?void 0:r())?e:[]]},this.register=this.register.bind(this),this.unregister=this.unregister.bind(this),this.destroy=this.destroy.bind(this),t&&a&&queueMicrotask(this.register)}get id(){var t,r;let n=oM(this,ei).value;return null!=(r=null==(t=e.pendingIdChanges)?void 0:t.get(this))?r:n}set id(t){var r,n;t!==(null!=(n=null==(r=e.pendingIdChanges)?void 0:r.get(this))?n:oM(this,ei).peek())&&(e.pendingIdChanges||(e.pendingIdChanges=new Map,queueMicrotask(()=>oO(e,et,er).call(e))),e.pendingIdChanges.set(this,t))}register(){var e;return null==(e=this.manager)?void 0:e.registry.register(this)}unregister(){var e;null==(e=this.manager)||e.registry.unregister(this)}destroy(){var e;null==(e=this.manager)||e.registry.unregister(this)}};en=ox(null),et=new WeakSet,er=function(){let e=oH.pendingIdChanges;oH.pendingIdChanges=null,e&&rJ(()=>{for(let[t,r]of e)oM(t,ei).value=r})},eo=new WeakMap,ei=new WeakMap,ea=new WeakMap,el=new WeakMap,oj(en,4,"manager",ee,oH,eo),oj(en,4,"data",Q,oH,ea),oj(en,4,"disabled",J,oH,el),oA(oH,et),oS(en,oH),oH.pendingIdChanges=null;var oq=oH,oX=class{constructor(){this.map=nt(new Map),this.cleanupFunctions=new WeakMap,this.register=(e,t)=>{let r=this.map.peek(),n=r.get(e),o=()=>this.unregister(e,t);if(n===t)return o;if(n&&n.id===e){let e=this.cleanupFunctions.get(n);null==e||e(),this.cleanupFunctions.delete(n)}let i=new Map(r);for(let[n,o]of r)if(o===t&&n!==e){i.delete(n);break}i.set(e,t),this.map.value=i;let a=nB(...t.effects());return this.cleanupFunctions.set(t,a),o},this.unregister=(e,t)=>{let r=this.map.peek();if(r.get(e)!==t)return;let n=this.cleanupFunctions.get(t);null==n||n(),this.cleanupFunctions.delete(t);let o=new Map(r);o.delete(e),this.map.value=o}}[Symbol.iterator](){return this.map.peek().values()}get value(){return this.map.value.values()}has(e){return this.map.value.has(e)}get(e){return this.map.value.get(e)}destroy(){for(let e of this){let t=this.cleanupFunctions.get(e);null==t||t(),e.destroy()}this.map.value=new Map}},oV=class extends(ef=oq,eh=[nL],ep=[nL],ed=[nL],eu=[nF],ec=[nF],es=[nF],ef){constructor(e,t){var{modifiers:r,type:n,sensors:o,plugins:i,effects:a}=e,l=ok(e,["modifiers","type","sensors","plugins","effects"]);super(ob(om({},l),{effects:()=>{var e;return[...null!=(e=null==a?void 0:a())?e:[],()=>{let{manager:e,plugins:t}=this;if(e&&t)for(let r of t){let{plugin:t}=oL(r);e.registry.plugins.register(t)}}]}}),t),oz(ev,5,this),oA(this,eg,oz(ev,8,this)),oz(ev,11,this),oA(this,em,oz(ev,12,this)),oz(ev,15,this),oA(this,eb,oz(ev,16,this,this.isDragSource?"dragging":"idle")),oz(ev,19,this),this.type=n,this.sensors=o,this.modifiers=r,this.alignment=l.alignment,this.plugins=i}pluginConfig(e){if(this.plugins)for(let t of this.plugins){let r=oL(t);if(r.plugin===e)return r.options}}get isDropping(){return"dropping"===this.status&&this.isDragSource}get isDragging(){return"dragging"===this.status&&this.isDragSource}get isDragSource(){var e,t;return(null==(t=null==(e=this.manager)?void 0:e.dragOperation.source)?void 0:t.id)===this.id}};ev=ox(ef),eg=new WeakMap,em=new WeakMap,eb=new WeakMap,oj(ev,4,"type",eh,oV,eg),oj(ev,4,"modifiers",ep,oV,em),oj(ev,4,"status",ed,oV,eb),oj(ev,2,"isDropping",eu,oV),oj(ev,2,"isDragging",ec,oV),oj(ev,2,"isDragSource",es,oV),oS(ev,oV);var oU=class extends(eS=oq,eI=[nL],ew=[nL],ey=[nL],ex=[nL],ek=[nL],e_=[nF],eS){constructor(e,t){var{accept:r,collisionDetector:n,collisionPriority:o,type:i}=e;super(ok(e,["accept","collisionDetector","collisionPriority","type"]),t),oz(ez,5,this),oA(this,ej,oz(ez,8,this)),oz(ez,11,this),oA(this,eE,oz(ez,12,this)),oz(ez,15,this),oA(this,eC,oz(ez,16,this)),oz(ez,19,this),oA(this,eM,oz(ez,20,this)),oz(ez,23,this),oA(this,eA,oz(ez,24,this)),oz(ez,27,this),this.accept=r,this.collisionDetector=n,this.collisionPriority=o,this.type=i}accepts(e){let{accept:t}=this;return!t||("function"==typeof t?t(e):!!e.type&&(Array.isArray(t)?t.includes(e.type):e.type===t))}get isDropTarget(){var e,t;return(null==(t=null==(e=this.manager)?void 0:e.dragOperation.target)?void 0:t.id)===this.id}};ez=ox(eS),ej=new WeakMap,eE=new WeakMap,eC=new WeakMap,eM=new WeakMap,eA=new WeakMap,oj(ez,4,"accept",eI,oU,ej),oj(ez,4,"type",ew,oU,eE),oj(ez,4,"collisionDetector",ey,oU,eC),oj(ez,4,"collisionPriority",ex,oU,eM),oj(ez,4,"shape",ek,oU,eA),oj(ez,2,"isDropTarget",e_,oU),oS(ez,oU);var oG=class{constructor(){this.registry=new Map}addEventListener(e,t){let{registry:r}=this,n=new Set(r.get(e));return n.add(t),r.set(e,n),()=>this.removeEventListener(e,t)}removeEventListener(e,t){let{registry:r}=this,n=new Set(r.get(e));n.delete(t),r.set(e,n)}dispatch(e,...t){let{registry:r}=this,n=r.get(e);if(n)for(let e of n)e(...t)}},oZ=class extends oG{constructor(e){super(),this.manager=e}dispatch(e,t){let r=[t,this.manager];super.dispatch(e,...r)}};function oY(e,t=!0){let r=!1;return ob(om({},e),{cancelable:t,get defaultPrevented(){return r},preventDefault(){t&&(r=!0)}})}var oK=class extends o${constructor(e){super(e);let t=[];this.destroy=nB(()=>{let{dragOperation:r,collisionObserver:n}=e;r.status.initializing&&(t=[],n.enable())},()=>{let r,{collisionObserver:n,monitor:o}=e,{collisions:i}=n;if(n.isDisabled()||oq.pendingIdChanges)return;let a=oY({collisions:i});if(o.dispatch("collision",a),a.defaultPrevented||(r=t,i.map(({id:e})=>e).join("")===r.map(({id:e})=>e).join("")))return;t=i;let[l]=i;r1(()=>{var t;(null==l?void 0:l.id)!==(null==(t=e.dragOperation.target)?void 0:t.id)&&(n.disable(),e.actions.setDropTarget(null==l?void 0:l.id).then(()=>{n.enable()}))})})}},oJ=((d=oJ||{})[d.Lowest=0]="Lowest",d[d.Low=1]="Low",d[d.Normal=2]="Normal",d[d.High=3]="High",d[d.Highest=4]="Highest",d),oQ=((p=oQ||{})[p.Collision=0]="Collision",p[p.ShapeIntersection=1]="ShapeIntersection",p[p.PointerIntersection=2]="PointerIntersection",p);e$=[nL],eF=[nF],eL=[nF],eD=[nF],eT=[nF],eO=[nF],eP=[nF];var o0=class{constructor(){oz(eB,5,this),oA(this,eN,oz(eB,8,this,"idle")),oz(eB,11,this)}get current(){return this.value}get idle(){return"idle"===this.value}get initializing(){return"initializing"===this.value}get initialized(){let{value:e}=this;return"idle"!==e&&"initialization-pending"!==e}get dragging(){return"dragging"===this.value}get dropped(){return"dropped"===this.value}set(e){this.value=e}};eB=ox(null),eN=new WeakMap,oj(eB,4,"value",e$,o0,eN),oj(eB,2,"current",eF,o0),oj(eB,2,"idle",eL,o0),oj(eB,2,"initializing",eD,o0),oj(eB,2,"initialized",eT,o0),oj(eB,2,"dragging",eO,o0),oj(eB,2,"dropped",eP,o0),oS(eB,o0);var o1=class{constructor(e){this.manager=e}setDragSource(e){let{dragOperation:t}=this.manager;t.sourceIdentifier="string"==typeof e||"number"==typeof e?e:e.id}setDropTarget(e){return r1(()=>{let{dragOperation:t}=this.manager,r=null!=e?e:null;if(t.targetIdentifier===r)return Promise.resolve(!1);t.targetIdentifier=r;let n=oY({operation:t.snapshot()});return t.status.dragging&&this.manager.monitor.dispatch("dragover",n),this.manager.renderer.rendering.then(()=>n.defaultPrevented)})}start(e){return r1(()=>{let{dragOperation:t}=this.manager;if(null!=e.source&&this.setDragSource(e.source),!t.source)throw Error("Cannot start a drag operation without a drag source");if(!t.status.idle)throw Error("Cannot start a drag operation while another is active");let r=new AbortController,{event:n,coordinates:o}=e;rJ(()=>{t.status.set("initialization-pending"),t.shape=null,t.canceled=!1,t.activatorEvent=null!=n?n:null,t.position.reset(o)});let i=oY({operation:t.snapshot()});return(this.manager.monitor.dispatch("beforedragstart",i),i.defaultPrevented)?(t.reset(),r.abort()):(t.status.set("initializing"),t.controller=r,this.manager.renderer.rendering.then(()=>{if(r.signal.aborted)return;let{status:e}=t;"initializing"===e.current&&rJ(()=>{t.status.set("dragging"),this.manager.monitor.dispatch("dragstart",{nativeEvent:n,operation:t.snapshot(),cancelable:!1})})})),r})}move(e){return r1(()=>{var t,r;let{dragOperation:n}=this.manager,{status:o,controller:i}=n;if(!o.dragging||!i||i.signal.aborted)return;let a=oY({nativeEvent:e.event,operation:n.snapshot(),by:e.by,to:e.to},null==(t=e.cancelable)||t);(null==(r=e.propagate)||r)&&this.manager.monitor.dispatch("dragmove",a),queueMicrotask(()=>{var t,r,o,i,l;if(a.defaultPrevented)return;let s=null!=(l=e.to)?l:{x:n.position.current.x+(null!=(r=null==(t=e.by)?void 0:t.x)?r:0),y:n.position.current.y+(null!=(i=null==(o=e.by)?void 0:o.y)?i:0)};n.position.current=s})})}stop(e={}){return r1(()=>{var t,r;let n,{dragOperation:o}=this.manager,{controller:i}=o;if(!i||i.signal.aborted)return;i.abort();let a=()=>{this.manager.renderer.rendering.then(()=>{o.status.set("dropped");let e=r1(()=>{var e;return(null==(e=o.source)?void 0:e.status)==="dropping"}),t=()=>{o.controller===i&&(o.controller=void 0),o.reset()};if(e){let{source:e}=o,r=nu(()=>{(null==e?void 0:e.status)==="idle"&&(r(),t())})}else this.manager.renderer.rendering.then(t)})};o.canceled=null!=(t=e.canceled)&&t,this.manager.monitor.dispatch("dragend",{nativeEvent:e.event,operation:o.snapshot(),canceled:null!=(r=e.canceled)&&r,suspend:()=>{let e={resume:()=>{},abort:()=>{}};return n=new Promise((t,r)=>{e.resume=t,e.abort=r}),e}}),n?n.then(a).catch(()=>o.reset()):a()})}},o2=class extends oF{constructor(e,t){super(e,t),this.manager=e,this.options=t}},o4=class extends AbortController{constructor(e,t){for(let r of(super(),this.constraints=e,this.onActivate=t,this.activated=!1,null!=e?e:[]))r.controller=this}onEvent(e){var t;if(!this.activated)if(null==(t=this.constraints)?void 0:t.length)for(let t of this.constraints)t.onEvent(e);else this.activate(e)}activate(e){this.activated||(this.activated=!0,this.onActivate(e))}abort(e){this.activated=!1,super.abort(e)}},o3=class{constructor(e){this.options=e,oA(this,eR)}set controller(e){oP(this,eR,e),e.signal.addEventListener("abort",()=>this.abort())}activate(e){var t;null==(t=oM(this,eR))||t.activate(e)}};eR=new WeakMap;var o5=class extends oF{constructor(e,t){super(e,t),this.manager=e,this.options=t}apply(e){return e.transform}},o6=class{constructor(e){this.draggables=new oX,this.droppables=new oX,this.plugins=new oB(e),this.sensors=new oB(e),this.modifiers=new oB(e)}register(e,t){if(e instanceof oV)return this.draggables.register(e.id,e);if(e instanceof oU)return this.droppables.register(e.id,e);if(e.prototype instanceof o5)return this.modifiers.register(e,t);if(e.prototype instanceof o2)return this.sensors.register(e,t);if(e.prototype instanceof oF)return this.plugins.register(e,t);throw Error("Invalid instance type")}unregister(e){if(e instanceof oq)return e instanceof oV?this.draggables.unregister(e.id,e):e instanceof oU?this.droppables.unregister(e.id,e):()=>{};if(e.prototype instanceof o5)return this.modifiers.unregister(e);if(e.prototype instanceof o2)return this.sensors.unregister(e);if(e.prototype instanceof oF)return this.plugins.unregister(e);throw Error("Invalid instance type")}destroy(){this.draggables.destroy(),this.droppables.destroy(),this.plugins.destroy(),this.sensors.destroy(),this.modifiers.destroy()}};eY=[nF],eZ=[nL],eG=[nL],eU=[nL],eV=[nL],eX=[nL],eq=[nF],eH=[nF],eW=[nF];var o8=class{constructor(e){oz(e0,5,this),oA(this,eK),oA(this,eJ),oA(this,eQ,new nN(void 0,(e,t)=>e&&t?e.equals(t):e===t)),this.status=new o0,oA(this,e1,oz(e0,8,this,!1)),oz(e0,11,this),oA(this,e2,oz(e0,12,this,null)),oz(e0,15,this),oA(this,e4,oz(e0,16,this,null)),oz(e0,19,this),oA(this,e3,oz(e0,20,this,null)),oz(e0,23,this),oA(this,e5,oz(e0,24,this,[])),oz(e0,27,this),this.position=new or({x:0,y:0}),oA(this,e6,{x:0,y:0}),oP(this,eK,e)}get shape(){let{current:e,initial:t,previous:r}=oM(this,eQ);return e&&t?{current:e,initial:t,previous:r}:null}set shape(e){e?oM(this,eQ).current=e:oM(this,eQ).reset()}get source(){var e;let t=this.sourceIdentifier;if(null==t)return null;let r=oM(this,eK).registry.draggables.get(t);return r&&oP(this,eJ,r),null!=(e=null!=r?r:oM(this,eJ))?e:null}get target(){var e;let t=this.targetIdentifier;return null!=t&&null!=(e=oM(this,eK).registry.droppables.get(t))?e:null}get transform(){let{x:e,y:t}=this.position.delta,r={x:e,y:t};for(let e of this.modifiers)r=e.apply(ob(om({},this.snapshot()),{transform:r}));return oP(this,e6,r),r}snapshot(){return r1(()=>({source:this.source,target:this.target,activatorEvent:this.activatorEvent,transform:oM(this,e6),shape:this.shape?nR(this.shape):null,position:nR(this.position),status:nR(this.status),canceled:this.canceled}))}reset(){rJ(()=>{this.status.set("idle"),this.sourceIdentifier=null,this.targetIdentifier=null,oM(this,eQ).reset(),this.position.reset({x:0,y:0}),oP(this,e6,{x:0,y:0}),this.modifiers=[]})}};e0=ox(null),eK=new WeakMap,eJ=new WeakMap,eQ=new WeakMap,e1=new WeakMap,e2=new WeakMap,e4=new WeakMap,e3=new WeakMap,e5=new WeakMap,e6=new WeakMap,oj(e0,2,"shape",eY,o8),oj(e0,4,"canceled",eZ,o8,e1),oj(e0,4,"activatorEvent",eG,o8,e2),oj(e0,4,"sourceIdentifier",eU,o8,e4),oj(e0,4,"targetIdentifier",eV,o8,e3),oj(e0,4,"modifiers",eX,o8,e5),oj(e0,2,"source",eq,o8),oj(e0,2,"target",eH,o8),oj(e0,2,"transform",eW,o8),oS(e0,o8);var o9={get rendering(){return Promise.resolve()}};function o7(e,t){return"function"==typeof e?e(t):null!=e?e:t}var ie=class{constructor(e){var t;this.destroy=()=>{this.dragOperation.status.idle||this.actions.stop({canceled:!0}),this.dragOperation.modifiers.forEach(e=>e.destroy()),this.registry.destroy(),this.collisionObserver.destroy()};let r=null!=e?e:{},n=o7(r.plugins,[]),o=o7(r.sensors,[]),i=o7(r.modifiers,[]),a=null!=(t=r.renderer)?t:o9,l=new oZ(this),s=new o6(this);this.registry=s,this.monitor=l,this.renderer=a,this.actions=new o1(this),this.dragOperation=new o8(this),this.collisionObserver=new oW(this),this.plugins=[oK,...n],this.modifiers=i,this.sensors=o;let{destroy:c}=this,u=nB(()=>{var e,t,r;let n=r1(()=>this.dragOperation.modifiers),o=this.modifiers;for(let e of n)o.includes(e)||e.destroy();this.dragOperation.modifiers=null!=(r=null==(t=null==(e=this.dragOperation.source)?void 0:e.modifiers)?void 0:t.map(e=>{let{plugin:t,options:r}=oL(e);return new t(this,r)}))?r:o});this.destroy=()=>{u(),c()}}get plugins(){return this.registry.plugins.values}set plugins(e){this.registry.plugins.values=e}get modifiers(){return this.registry.modifiers.values}set modifiers(e){this.registry.modifiers.values=e}get sensors(){return this.registry.sensors.values}set sensors(e){this.registry.sensors.values=e}},it=e=>{throw TypeError(e)},ir=(e,t,r)=>t.has(e)||it("Cannot "+r),io=(e,t,r)=>(ir(e,t,"read from private field"),t.get(e)),ii=(e,t,r)=>t.has(e)?it("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),ia=(e,t,r,n)=>(ir(e,t,"write to private field"),t.set(e,r),r),il=(e,t,r)=>(ir(e,t,"access private method"),r);function is(e){return!!e&&(e instanceof KeyframeEffect||"getKeyframes"in e&&"function"==typeof e.getKeyframes)}function ic(e,t){let r=e.getAnimations(),n=null;for(let e of r){if("running"!==e.playState)continue;let{effect:r}=e,o=(is(r)?r.getKeyframes():[]).filter(t);o.length>0&&(n=[o[o.length-1],e])}return n}function iu(e){let{width:t,height:r,top:n,left:o,bottom:i,right:a}=e.getBoundingClientRect();return{width:t,height:r,top:n,left:o,bottom:i,right:a}}function id(e){let t=Object.prototype.toString.call(e);return"[object Window]"===t||"[object global]"===t}function ip(e){return"nodeType"in e}function ih(e){var t,r,n;return e?id(e)?e:ip(e)?"defaultView"in e?null!=(t=e.defaultView)?t:window:null!=(n=null==(r=e.ownerDocument)?void 0:r.defaultView)?n:window:window:window}function iv(e){let{Document:t}=ih(e);return e instanceof t||"nodeType"in e&&e.nodeType===Node.DOCUMENT_NODE}function ig(e){return!(!e||id(e))&&(e instanceof ih(e).HTMLElement||"namespaceURI"in e&&"string"==typeof e.namespaceURI&&e.namespaceURI.endsWith("html"))}function im(e){return e instanceof ih(e).SVGElement||"namespaceURI"in e&&"string"==typeof e.namespaceURI&&e.namespaceURI.endsWith("svg")}function ib(e){return e?id(e)?e.document:ip(e)?iv(e)?e:ig(e)||im(e)?e.ownerDocument:document:document:document}function i_(e,t=e.getBoundingClientRect(),r=0){var n,o,i,a,l;let s=t,{ownerDocument:c}=e,u=null!=(n=c.defaultView)?n:window,d=e.parentElement;for(;d&&d!==c.documentElement;){if(!function(e){if("DETAILS"===e.tagName&&!1===e.open)return!1;let{overflow:t,overflowX:r,overflowY:n}=getComputedStyle(e);return"visible"===t&&"visible"===r&&"visible"===n}(d)){let e=d.getBoundingClientRect(),t=r*(e.bottom-e.top),n=r*(e.right-e.left),o=r*(e.bottom-e.top),i=r*(e.right-e.left);(s={top:Math.max(s.top,e.top-t),right:Math.min(s.right,e.right+n),bottom:Math.min(s.bottom,e.bottom+o),left:Math.max(s.left,e.left-i),width:0,height:0}).width=s.right-s.left,s.height=s.bottom-s.top}d=d.parentElement}let p=u.visualViewport,h=null!=(o=null==p?void 0:p.offsetTop)?o:0,f=null!=(i=null==p?void 0:p.offsetLeft)?i:0,v=null!=(a=null==p?void 0:p.width)?a:u.innerWidth,g=null!=(l=null==p?void 0:p.height)?l:u.innerHeight,m=r*g,b=r*v;return(s={top:Math.max(s.top,h-m),right:Math.min(s.right,f+v+b),bottom:Math.min(s.bottom,h+g+m),left:Math.max(s.left,f-b),width:0,height:0}).width=s.right-s.left,s.height=s.bottom-s.top,s.width<0&&(s.width=0),s.height<0&&(s.height=0),s}function ik(e){return{x:e.clientX,y:e.clientY}}var ix="u">typeof window&&void 0!==window.document&&void 0!==window.document.createElement;function iy(){return/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}function iw(){var e,t;let r=iy()?window.visualViewport:null;return{x:null!=(e=null==r?void 0:r.offsetLeft)?e:0,y:null!=(t=null==r?void 0:r.offsetTop)?t:0}}function iI(e){return!!e&&!!ip(e)&&e instanceof ih(e).ShadowRoot}function iS(e){if(e&&ip(e)){let t=e.getRootNode();if(iI(t)||t instanceof Document)return t}return ib(e)}function iz(e){return e.matchMedia("(prefers-reduced-motion: reduce)").matches}function ij(e){return"value"in e}function iE(e){return"CANVAS"===e.tagName}var iC=new WeakMap,iM=class{constructor(){this.entries=new Set,this.clear=()=>{for(let e of this.entries){let[t,{type:r,listener:n,options:o}]=e;t.removeEventListener(r,n,o)}this.entries.clear()}}bind(e,t){let r=Array.isArray(e)?e:[e],n=Array.isArray(t)?t:[t],o=[];for(let e of r)for(let t of n){let{type:r,listener:n,options:i}=t,a=[e,t];e.addEventListener(r,n,i),this.entries.add(a),o.push(a)}let i=this.entries;return function(){for(let e of o){let[t,{type:r,listener:n,options:o}]=e;t.removeEventListener(r,n,o),i.delete(e)}}}};function iA(e){let t=null==e?void 0:e.ownerDocument.defaultView;if(t&&t.self!==t.parent)return t.frameElement}function iP(e,t){let r,n;return function(...o){let i=this;if(n){let a;null==r||r(),a=setTimeout(()=>{e.apply(i,o),n=performance.now()},t-(performance.now()-n)),r=()=>clearTimeout(a)}else e.apply(i,o),n=performance.now()}}var iO=ix?ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},iT=class extends iO{constructor(e){super(t=>{io(this,e8)?e(t,this):ia(this,e8,!0)}),ii(this,e8,!1)}};e8=new WeakMap;var iD=Array.from({length:100},(e,t)=>t/100),iL=class{constructor(e,t,r={debug:!1,skipInitial:!1}){this.element=e,this.callback=t,ii(this,ta),this.disconnect=()=>{var e,t,r;ia(this,to,!0),null==(e=io(this,te))||e.disconnect(),null==(t=io(this,tt))||t.disconnect(),io(this,tr).disconnect(),null==(r=io(this,tn))||r.remove()},ii(this,e9,!0),ii(this,e7),ii(this,te),ii(this,tt),ii(this,tr),ii(this,tn),ii(this,to,!1),ii(this,ti,iP(()=>{var e,t,r;let{element:n}=this;if(null==(e=io(this,tt))||e.disconnect(),io(this,to)||!io(this,e9)||!n.isConnected)return;let o=null!=(t=n.ownerDocument)?t:document,{innerHeight:i,innerWidth:a}=null!=(r=o.defaultView)?r:window,l=n.getBoundingClientRect(),{top:s,left:c,bottom:u,right:d}=i_(n,l),p=-Math.floor(s),h=-Math.floor(c),f=-Math.floor(a-d),v=-Math.floor(i-u),g=`${p}px ${f}px ${v}px ${h}px`;this.boundingClientRect=l,ia(this,tt,new IntersectionObserver(e=>{let[t]=e,{intersectionRect:r}=t;1!==(1!==t.intersectionRatio?t.intersectionRatio:ot.intersectionRatio(r,i_(n)))&&io(this,ti).call(this)},{threshold:iD,rootMargin:g,root:o})),io(this,tt).observe(n),il(this,ta,tl).call(this)},75)),this.boundingClientRect=e.getBoundingClientRect(),ia(this,e9,function(e,t=e.getBoundingClientRect()){let{width:r,height:n}=i_(e,t);return r>0&&n>0}(e,this.boundingClientRect));let n=!0;this.callback=e=>{n&&(n=!1,r.skipInitial)||t(e)};let o=e.ownerDocument;(null==r?void 0:r.debug)&&(ia(this,tn,document.createElement("div")),io(this,tn).style.background="rgba(0,0,0,0.15)",io(this,tn).style.position="fixed",io(this,tn).style.pointerEvents="none",o.body.appendChild(io(this,tn))),ia(this,tr,new IntersectionObserver(t=>{var r,n;let{boundingClientRect:o,isIntersecting:i}=t[t.length-1],{width:a,height:l}=o,s=io(this,e9);ia(this,e9,i),(a||l)&&(s&&!i?(null==(r=io(this,tt))||r.disconnect(),this.callback(null),null==(n=io(this,te))||n.disconnect(),ia(this,te,void 0),io(this,tn)&&(io(this,tn).style.visibility="hidden")):io(this,ti).call(this),i&&!io(this,te)&&(ia(this,te,new iT(io(this,ti))),io(this,te).observe(e)))},{threshold:iD,root:o})),io(this,e9)&&!r.skipInitial&&this.callback(this.boundingClientRect),io(this,tr).observe(e)}};e9=new WeakMap,e7=new WeakMap,te=new WeakMap,tt=new WeakMap,tr=new WeakMap,tn=new WeakMap,to=new WeakMap,ti=new WeakMap,ta=new WeakSet,tl=function(){var e,t;!io(this,to)&&(il(this,ta,ts).call(this),(e=this.boundingClientRect)===(t=io(this,e7))||e&&t&&e.top==t.top&&e.left==t.left&&e.right==t.right&&e.bottom==t.bottom||(this.callback(this.boundingClientRect),ia(this,e7,this.boundingClientRect)))},ts=function(){if(io(this,tn)){let{top:e,left:t,width:r,height:n}=i_(this.element);io(this,tn).style.overflow="hidden",io(this,tn).style.visibility="visible",io(this,tn).style.top=`${Math.floor(e)}px`,io(this,tn).style.left=`${Math.floor(t)}px`,io(this,tn).style.width=`${Math.floor(r)}px`,io(this,tn).style.height=`${Math.floor(n)}px`}};var iF=new WeakMap,i$=new WeakMap,iB=class{constructor(e,t,r){this.callback=t,ii(this,tc),ii(this,tu,!1),ii(this,td),ii(this,tp,iP(e=>{if(!io(this,tu)&&e.target&&"contains"in e.target&&"function"==typeof e.target.contains){for(let t of io(this,td))if(e.target.contains(t)){this.callback(io(this,tc).boundingClientRect);break}}},75));let n=function(e){let t=new Set,r=iA(e);for(;r;)t.add(r),r=iA(r);return t}(e),o=function(e,t){let r=new Set;for(let n of e){let e=function(e,t){let r=iF.get(e);return r||(r={disconnect:new iL(e,t=>{let r=iF.get(e);r&&r.callbacks.forEach(e=>e(t))},{skipInitial:!0}).disconnect,callbacks:new Set}),r.callbacks.add(t),iF.set(e,r),()=>{r.callbacks.delete(t),0===r.callbacks.size&&(iF.delete(e),r.disconnect())}}(n,t);r.add(e)}return()=>r.forEach(e=>e())}(n,t),i=function(e,t){var r;let n=e.ownerDocument;if(!i$.has(n)){let e=new AbortController,t=new Set;document.addEventListener("scroll",e=>t.forEach(t=>t(e)),{capture:!0,passive:!0,signal:e.signal}),i$.set(n,{disconnect:()=>e.abort(),listeners:t})}let{listeners:o,disconnect:i}=null!=(r=i$.get(n))?r:{};return o&&i?(o.add(t),()=>{o.delete(t),0===o.size&&(i(),i$.delete(n))}):()=>{}}(e,io(this,tp));ia(this,td,n),ia(this,tc,new iL(e,t,r)),this.disconnect=()=>{io(this,tu)||(ia(this,tu,!0),o(),i(),io(this,tc).disconnect())}}};function iN(e){return"showPopover"in e&&"hidePopover"in e&&"function"==typeof e.showPopover&&"function"==typeof e.hidePopover}function iR(e){try{iN(e)&&e.isConnected&&e.hasAttribute("popover")&&!e.matches(":popover-open")&&e.showPopover()}catch(e){}}function iW(e){return!!ix&&!!e&&e===ib(e).scrollingElement}function iH(e){var t,r;let n=ih(e),o=iW(e)?function(e){var t,r,n,o;let{documentElement:i}=ib(e),a=ih(e).visualViewport,l=null!=(t=null==a?void 0:a.width)?t:i.clientWidth,s=null!=(r=null==a?void 0:a.height)?r:i.clientHeight,c=null!=(n=null==a?void 0:a.offsetTop)?n:0,u=null!=(o=null==a?void 0:a.offsetLeft)?o:0;return{top:c,left:u,right:u+l,bottom:c+s,width:l,height:s}}(e):iu(e),i=n.visualViewport,a=iW(e)?{height:null!=(t=null==i?void 0:i.height)?t:n.innerHeight,width:null!=(r=null==i?void 0:i.width)?r:n.innerWidth}:{height:e.clientHeight,width:e.clientWidth},l={current:{x:e.scrollLeft,y:e.scrollTop},max:{x:e.scrollWidth-a.width,y:e.scrollHeight-a.height}},s=l.current.y<=0,c=l.current.x<=0,u=l.current.y>=l.max.y,d=l.current.x>=l.max.x;return{rect:o,position:l,isTop:s,isLeft:c,isBottom:u,isRight:d}}tc=new WeakMap,tu=new WeakMap,td=new WeakMap,tp=new WeakMap;var iq=class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;for(let t of(this.pending=!1,this.tasks=new Set,this.resolvers=new Set,e))t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}},iX=new iq(e=>{"function"==typeof requestAnimationFrame?requestAnimationFrame(e):e()}),iV=new iq(e=>setTimeout(e,50)),iU=new Map,iG=iU.clear.bind(iU);function iZ(e,t=!1){if(!t)return iY(e);let r=iU.get(e);return r||(r=iY(e),iU.set(e,r),iV.schedule(iG)),r}function iY(e){return ih(e).getComputedStyle(e)}var iK={excludeElement:!0,escapeShadowDOM:!0};function iJ(e,t=iK){let{limit:r,excludeElement:n,escapeShadowDOM:o}=t,i=new Set;return e?function t(a){if(null!=r&&i.size>=r||!a)return i;if(iv(a)&&null!=a.scrollingElement&&!i.has(a.scrollingElement))return i.add(a.scrollingElement),i;if(o&&iI(a))return t(a.host);if(!ig(a))return im(a)?t(a.parentElement):i;if(i.has(a))return i;let l=iZ(a,!0);if(n&&a===e||function(e,t=iZ(e,!0)){let r=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(e=>{let n=t[e];return"string"==typeof n&&r.test(n)})}(a,l)&&i.add(a),function(e,t=iZ(e,!0)){return"fixed"===t.position||"sticky"===t.position}(a,l)){let{scrollingElement:e}=a.ownerDocument;return e&&i.add(e),i}return t(a.parentNode)}(e):i}function iQ(e,t=window.frameElement){let r={x:0,y:0,scaleX:1,scaleY:1};if(!e)return r;let n=iA(e);for(;n&&n!==t;){let e=iu(n),{x:t,y:o}=function(e,t=iu(e)){let r=Math.round(t.width),n=Math.round(t.height);if(ig(e))return{x:r/e.offsetWidth,y:n/e.offsetHeight};let o=iZ(e,!0);return{x:(parseFloat(o.width)||r)/r,y:(parseFloat(o.height)||n)/n}}(n,e);r.x=r.x+e.left,r.y=r.y+e.top,r.scaleX=r.scaleX*t,r.scaleY=r.scaleY*o,n=iA(n)}return r}function i0(e){if("none"===e)return null;let[t,r,n="0"]=e.split(" "),o={x:parseFloat(t),y:parseFloat(r),z:parseInt(n,10)};return isNaN(o.x)&&isNaN(o.y)?null:{x:isNaN(o.x)?0:o.x,y:isNaN(o.y)?0:o.y,z:isNaN(o.z)?0:o.z}}function i1(e){var t,r,n,o,i,a,l,s,c;let{scale:u,transform:d,translate:p}=e,h=function(e){if("none"===e)return null;let t=e.split(" "),r=parseFloat(t[0]),n=parseFloat(t[1]);return isNaN(r)&&isNaN(n)?null:{x:isNaN(r)?n:r,y:isNaN(n)?r:n}}(u),f=i0(p),v=function(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}(d);if(!v&&!h&&!f)return null;let g={x:null!=(t=null==h?void 0:h.x)?t:1,y:null!=(r=null==h?void 0:h.y)?r:1},m={x:null!=(n=null==f?void 0:f.x)?n:0,y:null!=(o=null==f?void 0:f.y)?o:0},b={x:null!=(i=null==v?void 0:v.x)?i:0,y:null!=(a=null==v?void 0:v.y)?a:0,scaleX:null!=(l=null==v?void 0:v.scaleX)?l:1,scaleY:null!=(s=null==v?void 0:v.scaleY)?s:1};return{x:m.x+b.x,y:m.y+b.y,z:null!=(c=null==f?void 0:f.z)?c:0,scaleX:g.x*b.scaleX,scaleY:g.y*b.scaleY}}var i2=((h=i2||{})[h.Idle=0]="Idle",h[h.Forward=1]="Forward",h[h.Reverse=-1]="Reverse",h),i4={x:.2,y:.2},i3={x:10,y:10};function i5(e,{block:t="nearest",inline:r="nearest"}={}){if(!ig(e))return;let n=iJ(e),o=[];for(let i of n){if(!ig(i))continue;let{top:n,left:a}=function(e,t){let r=i6(e),n=i6(t);return{top:r.top-n.top-t.clientTop,left:r.left-n.left-t.clientLeft}}(e,i),l=n,s=a;for(let e of o)l-=e.scrollTop,s-=e.scrollLeft;if("none"!==t){let r=l<i.scrollTop;r!==l+e.offsetHeight>i.scrollTop+i.clientHeight&&("center"===t?i.scrollTop=l-i.clientHeight/2+e.offsetHeight/2:r?i.scrollTop=l:i.scrollTop=l+e.offsetHeight-i.clientHeight)}if("none"!==r){let t=s<i.scrollLeft;t!==s+e.offsetWidth>i.scrollLeft+i.clientWidth&&("center"===r?i.scrollLeft=s-i.clientWidth/2+e.offsetWidth/2:t?i.scrollLeft=s:i.scrollLeft=s+e.offsetWidth-i.clientWidth)}o.push(i)}}function i6(e){let t=0,r=0,n=e;for(;n;){t+=n.offsetTop,r+=n.offsetLeft;let e=n.offsetParent;if(!ig(e))break;t+=e.clientTop,r+=e.clientLeft,n=e}return{top:t,left:r}}function i8({element:e,keyframes:t,options:r}){return e.animate(t,r).finished}function i9(e,t=iZ(e).translate,r=!0){if(r){let t=ic(e,e=>"translate"in e);if(t){let{translate:e=""}=t[0];if("string"==typeof e){let t=i0(e);if(t)return t}}}if(t){let e=i0(t);if(e)return e}return{x:0,y:0,z:0}}var i7=new iq(e=>setTimeout(e,0)),ae=new Map,at=ae.clear.bind(ae),ar=class extends ot{constructor(e,t={}){var r,n,o,i;let a,{frameTransform:l=iQ(e),ignoreTransforms:s,getBoundingClientRect:c=iu}=t,u=function(e,t){let r=(function(e){let t=e.ownerDocument,r=ae.get(t);if(r)return r;r=t.getAnimations(),ae.set(t,r),i7.schedule(at);let n=r.filter(t=>is(t.effect)&&t.effect.target===e);return ae.set(e,n),r})(e).filter(e=>{var r,n;if(is(e.effect)){let{target:o}=e.effect;if(null==(n=o&&(null==(r=t.isValidTarget)?void 0:r.call(t,o)))||n)return e.effect.getKeyframes().some(e=>{for(let r of t.properties)if(e[r])return!0})}}).map(e=>{let{effect:t,currentTime:r}=e,n=null==t?void 0:t.getComputedTiming().duration;if(!e.pending&&"finished"!==e.playState&&"number"==typeof n&&"number"==typeof r&&r<n)return e.currentTime=n,()=>{e.currentTime=r}});if(r.length>0)return()=>r.forEach(e=>null==e?void 0:e())}(e,{properties:["transform","translate","scale","width","height"],isValidTarget:t=>(t!==e||iy())&&t.contains(e)}),d=c(e),{top:p,left:h,width:f,height:v}=d,g=iZ(e),m=i1(g),b={x:null!=(r=null==m?void 0:m.scaleX)?r:1,y:null!=(n=null==m?void 0:m.scaleY)?n:1},_=function(e,t){let r,n,o,i=e.getAnimations();if(!i.length)return null;let a=!1;for(let e of i){if("running"!==e.playState)continue;let t=is(e.effect)?e.effect.getKeyframes():[],i=t[t.length-1];if(!i)continue;let{transform:l,translate:s,scale:c}=i;"string"==typeof l&&l&&(r=l,a=!0),"string"==typeof s&&s&&(n=s,a=!0),"string"==typeof c&&c&&(o=c,a=!0)}return a?i1({transform:null!=r?r:t.transform,translate:null!=n?n:t.translate,scale:null!=o?o:t.scale}):null}(e,g);null==u||u(),m&&(a=function(e,t,r){let{scaleX:n,scaleY:o,x:i,y:a}=t,l=e.left-i-(1-n)*parseFloat(r),s=e.top-a-(1-o)*parseFloat(r.slice(r.indexOf(" ")+1)),c=n?e.width/n:e.width,u=o?e.height/o:e.height;return{width:c,height:u,top:s,right:l+c,bottom:s+u,left:l}}(d,m,g.transformOrigin),(s||_)&&(p=a.top,h=a.left,f=a.width,v=a.height));let k={width:null!=(o=null==a?void 0:a.width)?o:f,height:null!=(i=null==a?void 0:a.height)?i:v};if(_&&!s&&a){let e=function(e,t,r){let{scaleX:n,scaleY:o,x:i,y:a}=t,l=e.left+i+(1-n)*parseFloat(r),s=e.top+a+(1-o)*parseFloat(r.slice(r.indexOf(" ")+1)),c=n?e.width*n:e.width,u=o?e.height*o:e.height;return{width:c,height:u,top:s,right:l+c,bottom:s+u,left:l}}(a,_,g.transformOrigin);p=e.top,h=e.left,f=e.width,v=e.height,b.x=_.scaleX,b.y=_.scaleY}l&&(s||(h*=l.scaleX,f*=l.scaleX,p*=l.scaleY,v*=l.scaleY),h+=l.x,p+=l.y),super(h,p,f,v),this.scale=b,this.intrinsicWidth=k.width,this.intrinsicHeight=k.height}};function an(e){return"style"in e&&"object"==typeof e.style&&null!==e.style&&"setProperty"in e.style&&"removeProperty"in e.style&&"function"==typeof e.style.setProperty&&"function"==typeof e.style.removeProperty}var ao=class{constructor(e){this.element=e,this.initial=new Map}set(e,t=""){let{element:r}=this;if(an(r))for(let[n,o]of Object.entries(e)){let e=`${t}${n}`;this.initial.has(e)||this.initial.set(e,r.style.getPropertyValue(e)),r.style.setProperty(e,"string"==typeof o?o:`${o}px`)}}remove(e,t=""){let{element:r}=this;if(an(r))for(let n of e){let e=`${t}${n}`;r.style.removeProperty(e)}}reset(){let{element:e}=this;if(an(e)){for(let[t,r]of this.initial)e.style.setProperty(t,r);""===e.getAttribute("style")&&e.removeAttribute("style")}}};function ai(e){return!!e&&(e instanceof ih(e).Element||ip(e)&&e.nodeType===Node.ELEMENT_NODE)}function aa(e){if(!e)return!1;let{KeyboardEvent:t}=ih(e.target);return e instanceof t}var al={};function as(e){let t=null==al[e]?0:al[e]+1;return al[e]=t,`${e}-${t}`}var ac=e=>{var t;return null!=(t=(({dragOperation:e,droppable:t})=>{let r=e.position.current;if(!r)return null;let{id:n}=t;return t.shape&&t.shape.containsPoint(r)?{id:n,value:1/oe.distance(t.shape.center,r),type:oQ.PointerIntersection,priority:oJ.High}:null})(e))?t:(({dragOperation:e,droppable:t})=>{let{shape:r}=e;if(!t.shape||!(null==r?void 0:r.current))return null;let n=r.current.intersectionArea(t.shape);if(n){let{position:o}=e,i=oe.distance(t.shape.center,o.current),a=n/(r.current.area+t.shape.area-n);return{id:t.id,value:a/i,type:oQ.ShapeIntersection,priority:oJ.Normal}}return null})(e)},au=e=>{let{dragOperation:t,droppable:r}=e,{shape:n,position:o}=t;if(!r.shape)return null;let i=n?ot.from(n.current.boundingRectangle).corners:void 0,a=ot.from(r.shape.boundingRectangle).corners.reduce((e,t,r)=>{var n;return e+oe.distance(oe.from(t),null!=(n=null==i?void 0:i[r])?n:o.current)},0);return{id:r.id,value:1/(a/4),type:oQ.Collision,priority:oJ.Normal}},ad=Object.create,ap=Object.defineProperty,ah=Object.defineProperties,af=Object.getOwnPropertyDescriptor,av=Object.getOwnPropertyDescriptors,ag=Object.getOwnPropertySymbols,am=Object.prototype.hasOwnProperty,ab=Object.prototype.propertyIsEnumerable,a_=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),ak=e=>{throw TypeError(e)},ax=(e,t,r)=>t in e?ap(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,ay=(e,t)=>{for(var r in t||(t={}))am.call(t,r)&&ax(e,r,t[r]);if(ag)for(var r of ag(t))ab.call(t,r)&&ax(e,r,t[r]);return e},aw=(e,t)=>ap(e,"name",{value:t,configurable:!0}),aI=(e,t)=>{var r={};for(var n in e)am.call(e,n)&&0>t.indexOf(n)&&(r[n]=e[n]);if(null!=e&&ag)for(var n of ag(e))0>t.indexOf(n)&&ab.call(e,n)&&(r[n]=e[n]);return r},aS=e=>{var t;return[,,,ad(null!=(t=null==e?void 0:e[a_("metadata")])?t:null)]},az=["class","method","getter","setter","accessor","field","value","get","set"],aj=e=>void 0!==e&&"function"!=typeof e?ak("Function expected"):e,aE=(e,t,r,n,o)=>({kind:az[e],name:t,metadata:n,addInitializer:e=>r._?ak("Already initialized"):o.push(aj(e||null))}),aC=(e,t)=>ax(t,a_("metadata"),e[3]),aM=(e,t,r,n)=>{for(var o=0,i=e[t>>1],a=i&&i.length;o<a;o++)1&t?i[o].call(r):n=i[o].call(r,n);return n},aA=(e,t,r,n,o,i)=>{var a,l,s,c,u,d=7&t,p=!!(8&t),h=!!(16&t),f=d>3?e.length+1:d?p?1:2:0,v=az[d+5],g=d>3&&(e[f-1]=[]),m=e[f]||(e[f]=[]),b=d&&(h||p||(o=o.prototype),d<5&&(d>3||!h)&&af(d<4?o:{get[r](){return aT(this,i)},set[r](e){return aL(this,i,e)}},r));d?h&&d<4&&aw(i,(d>2?"set ":d>1?"get ":"")+r):aw(o,r);for(var _=n.length-1;_>=0;_--)c=aE(d,r,s={},e[3],m),d&&(c.static=p,c.private=h,u=c.access={has:h?e=>aO(o,e):e=>r in e},3^d&&(u.get=h?e=>(1^d?aT:aF)(e,o,4^d?i:b.get):e=>e[r]),d>2&&(u.set=h?(e,t)=>aL(e,o,t,4^d?i:b.set):(e,t)=>e[r]=t)),l=(0,n[_])(d?d<4?h?i:b[v]:d>4?void 0:{get:b.get,set:b.set}:o,c),s._=1,4^d||void 0===l?aj(l)&&(d>4?g.unshift(l):d?h?i=l:b[v]=l:o=l):"object"!=typeof l||null===l?ak("Object expected"):(aj(a=l.get)&&(b.get=a),aj(a=l.set)&&(b.set=a),aj(a=l.init)&&g.unshift(a));return d||aC(e,o),b&&ap(o,r,b),h?4^d?i:b:o},aP=(e,t,r)=>t.has(e)||ak("Cannot "+r),aO=(e,t)=>Object(t)!==t?ak('Cannot use the "in" operator on this value'):e.has(t),aT=(e,t,r)=>(aP(e,t,"read from private field"),r?r.call(e):t.get(e)),aD=(e,t,r)=>t.has(e)?ak("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),aL=(e,t,r,n)=>(aP(e,t,"write to private field"),n?n.call(e,r):t.set(e,r),r),aF=(e,t,r)=>(aP(e,t,"access private method"),r),a$={draggable:"To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel."},aB={dragstart({operation:{source:e}}){if(e)return`Picked up draggable item ${e.id}.`},dragover({operation:{source:e,target:t}}){if(e&&e.id!==(null==t?void 0:t.id))return t?`Draggable item ${e.id} was moved over droppable target ${t.id}.`:`Draggable item ${e.id} is no longer over a droppable target.`},dragend({operation:{source:e,target:t},canceled:r}){if(e)return r?`Dragging was cancelled. Draggable item ${e.id} was dropped.`:t?`Draggable item ${e.id} was dropped over droppable target ${t.id}`:`Draggable item ${e.id} was dropped.`}},aN=["dragover","dragmove"],aR=class extends oF{constructor(e,t){var r,n;let o,i,a,l,s,c;super(e);let{id:u,idPrefix:{description:d="dnd-kit-description",announcement:p="dnd-kit-announcement"}={},announcements:h=aB,screenReaderInstructions:f=a$,debounce:v=500}=null!=t?t:{},g=u?`${d}-${u}`:as(d),m=u?`${p}-${u}`:as(p),b=(e=l)=>{a&&e&&(null==a?void 0:a.nodeValue)!==e&&(a.nodeValue=e)},_=()=>iX.schedule(b),k=(r=_,n=v,(c=()=>{clearTimeout(s),s=setTimeout(r,n)}).cancel=()=>clearTimeout(s),c),x=Object.entries(h).map(([e,t])=>this.manager.monitor.addEventListener(e,(r,n)=>{let o=a;if(!o)return;let i=null==t?void 0:t(r,n);i&&o.nodeValue!==i&&(l=i,aN.includes(e)?k():(_(),k.cancel()))})),y=()=>{var e;let t=[];if(!(null==o?void 0:o.isConnected)){let r;e=f.draggable,(r=document.createElement("div")).id=g,r.style.setProperty("display","none"),r.textContent=e,o=r,t.push(o)}if(!(null==i?void 0:i.isConnected)){let e;(e=document.createElement("div")).id=m,e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),e.style.setProperty("position","fixed"),e.style.setProperty("width","1px"),e.style.setProperty("height","1px"),e.style.setProperty("margin","-1px"),e.style.setProperty("border","0"),e.style.setProperty("padding","0"),e.style.setProperty("overflow","hidden"),e.style.setProperty("clip","rect(0 0 0 0)"),e.style.setProperty("clip-path","inset(100%)"),e.style.setProperty("white-space","nowrap"),i=e,a=document.createTextNode(""),i.appendChild(a),t.push(i)}t.length>0&&document.body.append(...t)},w=new Set;function I(){for(let e of w)e()}this.registerEffect(()=>{var e;for(let t of(w.clear(),this.manager.registry.draggables.value)){let r=null!=(e=t.handle)?e:t.element;if(r){for(let e of(o&&i||w.add(y),(!["input","select","textarea","a","button"].includes(r.tagName.toLowerCase())||iy())&&!r.hasAttribute("tabindex")&&w.add(()=>r.setAttribute("tabindex","0")),r.hasAttribute("role")||"button"===r.tagName.toLowerCase()||w.add(()=>r.setAttribute("role","button")),r.hasAttribute("aria-roledescription")||w.add(()=>r.setAttribute("aria-roledescription","draggable")),r.hasAttribute("aria-describedby")||w.add(()=>r.setAttribute("aria-describedby",g)),["aria-pressed","aria-grabbed"])){let n=String(t.isDragging);r.getAttribute(e)!==n&&w.add(()=>r.setAttribute(e,n))}let e=String(t.disabled);r.getAttribute("aria-disabled")!==e&&w.add(()=>r.setAttribute("aria-disabled",e))}}w.size>0&&iX.schedule(I)}),this.destroy=()=>{super.destroy(),null==o||o.remove(),null==i||i.remove(),x.forEach(e=>e())}}},aW=new Map,aH=class extends(tm=o$,tg=[nL],tv=[nF],tf=[nF],th=[nF],tm){constructor(e,t){super(e,t),aM(t_,5,this),aD(this,tx),aD(this,tb,new Set),aD(this,tk,aM(t_,8,this,new Set)),aM(t_,11,this),this.registerEffect(aF(this,tx,ty))}register(e){return aT(this,tb).add(e),()=>{aT(this,tb).delete(e)}}addRoot(e){return r1(()=>{let t=new Set(this.additionalRoots);t.add(e),this.additionalRoots=t}),()=>{r1(()=>{let t=new Set(this.additionalRoots);t.delete(e),this.additionalRoots=t})}}get sourceRoot(){var e;let{source:t}=this.manager.dragOperation;return iS(null!=(e=null==t?void 0:t.element)?e:null)}get targetRoot(){var e;let{target:t}=this.manager.dragOperation;return iS(null!=(e=null==t?void 0:t.element)?e:null)}get roots(){let{status:e}=this.manager.dragOperation;return e.initializing||e.initialized?new Set([...[this.sourceRoot,this.targetRoot].filter(e=>null!=e),...this.additionalRoots]):new Set}};t_=aS(tm),tb=new WeakMap,tk=new WeakMap,tx=new WeakSet,ty=function(){let{roots:e}=this,t=[];for(let r of e)for(let e of aT(this,tb))t.push(aF(this,tx,tw).call(this,r,e));return()=>{for(let e of t)e()}},tw=function(e,t){let r=aW.get(e);r||(r=new Map,aW.set(e,r));let n=r.get(t);if(!n){let o=iv(e)?aF(this,tx,tI).call(this,e,r,t):aF(this,tx,tS).call(this,e,r,t);if(!o)return()=>{};n=o,r.set(t,n)}n.refCount++;let o=!1;return()=>{o||(o=!0,n.refCount--,0===n.refCount&&n.cleanup())}},tI=function(e,t,r){var n;let o=e.createElement("style"),{nonce:i}=null!=(n=this.options)?n:{};i&&o.setAttribute("nonce",i),o.textContent=r,e.head.prepend(o);let a=new MutationObserver(t=>{for(let r of t)for(let t of Array.from(r.removedNodes))if(t===o)return void e.head.prepend(o)});return a.observe(e.head,{childList:!0}),{refCount:0,cleanup:()=>{a.disconnect(),o.remove(),t.delete(r),0===t.size&&aW.delete(e)}}},tS=function(e,t,r){"adoptedStyleSheets"in e&&Array.isArray(e.adoptedStyleSheets);let n=e.ownerDocument.defaultView,{CSSStyleSheet:o}=null!=n?n:{};if(!o)return null;let i=new o;return i.replaceSync(r),e.adoptedStyleSheets.push(i),{refCount:0,cleanup:()=>{var n;if(iI(e)&&(null==(n=e.host)?void 0:n.isConnected)){let t=e.adoptedStyleSheets.indexOf(i);-1!==t&&e.adoptedStyleSheets.splice(t,1)}t.delete(r),0===t.size&&aW.delete(e)}}},aA(t_,4,"additionalRoots",tg,aH,tk),aA(t_,2,"sourceRoot",tv,aH),aA(t_,2,"targetRoot",tf,aH),aA(t_,2,"roots",th,aH),aC(t_,aH),aH.configure=oD(aH);var aq=class extends oF{constructor(e,t){super(e,t),this.manager=e;let{cursor:r="grabbing"}=null!=t?t:{},n=e.registry.plugins.get(aH),o=null==n?void 0:n.register(`* { cursor: ${r} !important; }`);if(o){let e=this.destroy.bind(this);this.destroy=()=>{o(),e()}}}},aX="data-dnd-",aV=`${aX}dropping`,aU="--dnd-",aG=`${aX}dragging`,aZ=`${aX}placeholder`,aY=[aG,aZ,"popover","aria-pressed","aria-grabbing"],aK=["view-transition-name"],aJ=`
  :is(:root,:host) [${aG}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${aU}top, 0px) !important;
    left: var(${aU}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${aU}width, auto);
    max-width: var(${aU}width, auto);
    height: var(${aU}height, auto);
    max-height: var(${aU}height, auto);
    transform: var(${aU}transform, none) !important;
    transition: var(${aU}transition) !important;
  }

  :is(:root,:host) [${aZ}] {
    transition: none;
  }

  :is(:root,:host) [${aZ}='hidden'] {
    visibility: hidden;
  }

  [${aG}] * {
    pointer-events: none !important;
  }

  [${aG}]:not([${aV}]) {
    translate: var(${aU}translate) !important;
  }

  [${aG}][style*='${aU}scale'] {
    scale: var(${aU}scale) !important;
    transform-origin: var(${aU}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${aG}][popover]) {
      overflow: visible;
      background: unset;
      border: unset;
      margin: unset;
      padding: unset;
      color: inherit;

      &:is(input, button) {
        border: revert;
        background: revert;
      }
    }
  }
  [${aG}]::backdrop, [${aX}overlay]:not([${aG}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g," ").replace(/\s+/g," ").trim();function aQ(e,t){return e===t||iA(e)===iA(t)}function a0(e){let{target:t}=e;"newState"in e&&"closed"===e.newState&&ai(t)&&t.hasAttribute("popover")&&requestAnimationFrame(()=>iR(t))}function a1(e){return"TR"===e.tagName}var a2=class extends(tj=oF,tz=[nL],tj){constructor(e,t){super(e,t),aD(this,tM),aD(this,tC,aM(tE,8,this)),aM(tE,11,this),this.state={initial:{},current:{}};let r=e.registry.plugins.get(aH),n=null==r?void 0:r.register(aJ);if(n){let e=this.destroy.bind(this);this.destroy=()=>{n(),e()}}this.registerEffect(aF(this,tM,tA).bind(this,r)),this.registerEffect(aF(this,tM,tP))}};tE=aS(tj),tC=new WeakMap,tM=new WeakSet,tA=function(e){let{overlay:t}=this;if(!t||!e)return;let r=iS(t);if(r)return e.addRoot(r)},tP=function(){var e,t,r,n,o,i,a,l;let s,c,u,{state:d,manager:p,options:h}=this,{dragOperation:f}=p,{position:v,source:g,status:m}=f;if(m.idle){d.current={},d.initial={};return}if(!g)return;let{element:b}=g,_=g.pluginConfig(a2),k=null!=(t=null!=(e=null==_?void 0:_.feedback)?e:null==h?void 0:h.feedback)?t:"default",x="function"==typeof k?k(g,p):k;if(!b||"none"===x||!m.initialized||m.initializing)return;let{initial:y}=d,w=null!=(r=this.overlay)?r:b,I=iQ(w),S=iQ(b),z=!aQ(b,w),j=new ar(b,{frameTransform:z?S:null,ignoreTransforms:!z}),E={x:S.scaleX/I.scaleX,y:S.scaleY/I.scaleY},{width:C,height:M,top:A,left:P}=j;z&&(C/=E.x,M/=E.y);let O=new ao(w),T=iZ(b),{transition:D,translate:L,boxSizing:F,paddingBlockStart:$,paddingBlockEnd:B,paddingInlineStart:N,paddingInlineEnd:R,borderInlineStartWidth:W,borderInlineEndWidth:H,borderBlockStartWidth:q,borderBlockEndWidth:X}=T,V=D.split(",").filter(e=>!/^\s*(transform|translate|scale)\b/.test(e)).join(","),U=i1(T),G=T.transform,Z="clone"===x,Y="content-box"===F,K=Y?parseInt(N)+parseInt(R)+parseInt(W)+parseInt(H):0,J=Y?parseInt($)+parseInt(B)+parseInt(q)+parseInt(X):0,Q="move"===x||this.overlay?null:function(e,t="hidden"){return r1(()=>{let r,n,o,{element:i,manager:a}=e;if(!i||!a)return;let l=function(e,t){let r=new Map;for(let n of t)if(n.element&&(e===n.element||e.contains(n.element))){let e=`${aX}${as("dom-id")}`;n.element.setAttribute(e,""),r.set(n,e)}return r}(i,a.registry.droppables),s=[],c=(r="input, textarea, select, canvas, [contenteditable]",n=i.cloneNode(!0),o=Array.from(i.querySelectorAll(r)),Array.from(n.querySelectorAll(r)).forEach((e,t)=>{let r=o[t];if(ij(e)&&ij(r)&&("file"!==e.type&&(e.value=r.value),"radio"===e.type&&e.name&&(e.name=`Cloned__${e.name}`)),iE(e)&&iE(r)&&r.width>0&&r.height>0){let t=e.getContext("2d");null==t||t.drawImage(r,0,0)}}),n),{remove:u}=c;return function(e,t,r){for(let[n,o]of e){if(!n.element)continue;let e=`[${o}]`,i=t.matches(e)?t:t.querySelector(e);if(n.element.removeAttribute(o),!i)continue;let a=n.element;n.proxy=i,i.removeAttribute(o),iC.set(a,i),r.push(()=>{iC.delete(a),n.proxy=void 0})}}(l,c,s),function(e,t="hidden"){e.setAttribute("inert","true"),e.setAttribute("tab-index","-1"),e.setAttribute("aria-hidden","true"),e.setAttribute(aZ,t)}(c,t),c.remove=()=>{s.forEach(e=>e()),u.call(c)},c})}(g,Z?"clone":"hidden"),ee=r1(()=>aa(p.dragOperation.activatorEvent));if(!y.translate){if(this.overlay&&U)y.translate={x:U.x,y:U.y};else if("none"!==L){let e=i0(L);e&&(y.translate=e)}}if(!y.transformOrigin){let e=r1(()=>v.current),t=P+(null!=(n=null==U?void 0:U.x)?n:0),r=A+(null!=(o=null==U?void 0:U.y)?o:0);y.transformOrigin={x:(e.x-t*I.scaleX-I.x)/(C*I.scaleX),y:(e.y-r*I.scaleY-I.y)/(M*I.scaleY)}}let{transformOrigin:et}=y,er=A*I.scaleY+I.y,en=P*I.scaleX+I.x;if(!y.coordinates&&(y.coordinates={x:en,y:er},1!==E.x||1!==E.y)){let{scaleX:e,scaleY:t}=S,{x:r,y:n}=et;y.coordinates.x+=(C*e-C)*r,y.coordinates.y+=(M*t-M)*n}y.dimensions||(y.dimensions={width:C,height:M}),y.frameTransform||(y.frameTransform=I);let eo={x:y.coordinates.x-en,y:y.coordinates.y-er},ei={width:(y.dimensions.width*y.frameTransform.scaleX-C*I.scaleX)*et.x,height:(y.dimensions.height*y.frameTransform.scaleY-M*I.scaleY)*et.y},ea={x:eo.x/I.scaleX+ei.width,y:eo.y/I.scaleY+ei.height},el={left:P+ea.x,top:A+ea.y};w.setAttribute(aG,"true");let es=r1(()=>f.transform),ec=null!=(i=y.translate)?i:{x:0,y:0},eu=es.x*I.scaleX+ec.x,ed=es.y*I.scaleY+ec.y,ep=iw();O.set({width:C-K,height:M-J,top:el.top+ep.y,left:el.left+ep.x,translate:`${eu}px ${ed}px 0`,transform:this.overlay?"none":G,transition:V?`${V}, translate 0ms linear`:"translate 0ms linear",scale:z?`${E.x} ${E.y}`:"","transform-origin":`${100*et.x}% ${100*et.y}%`},aU),Q&&(b.insertAdjacentElement("afterend",Q),(null==h?void 0:h.rootElement)&&("function"==typeof h.rootElement?h.rootElement(g):h.rootElement).appendChild(b)),iN(w)&&(w.hasAttribute("popover")||w.setAttribute("popover","manual"),iR(w),w.addEventListener("beforetoggle",a0));let eh=(l={placeholder:Q,element:b,feedbackElement:w,frameTransform:I,transformOrigin:et,width:C,height:M,top:A,left:P,widthOffset:K,heightOffset:J,delta:ea,styles:O,dragOperation:f,getTranslate:()=>d.current.translate,getElementMutationObserver:()=>s,getSavedCellWidths:()=>u,setSavedCellWidths:e=>{u=e}},new ResizeObserver(()=>{var e,t,r;let n=new ar(l.placeholder,{frameTransform:l.frameTransform,ignoreTransforms:!0}),o=null!=(e=l.transformOrigin)?e:{x:1,y:1},i=(l.width-n.width)*o.x+l.delta.x,a=(l.height-n.height)*o.y+l.delta.y,s=iw();if(l.styles.set({width:n.width-l.widthOffset,height:n.height-l.heightOffset,top:l.top+a+s.y,left:l.left+i+s.x},aU),null==(t=l.getElementMutationObserver())||t.takeRecords(),a1(l.element)&&a1(l.placeholder)){let e=Array.from(l.element.cells),t=Array.from(l.placeholder.cells);for(let[r,n]of(l.getSavedCellWidths()||l.setSavedCellWidths(e.map(e=>e.style.width)),e.entries())){let e=t[r];n.style.width=`${e.getBoundingClientRect().width}px`}}let c=null!=(r=l.getTranslate())?r:{x:0,y:0},u=l.left+i+s.x+c.x,d=l.top+a+s.y+c.y,p=n.width-l.widthOffset,h=n.height-l.heightOffset,f=l.frameTransform;l.dragOperation.shape=new ot(u*f.scaleX+f.x,d*f.scaleY+f.y,p*f.scaleX,h*f.scaleY)})),ef=new ar(w);r1(()=>f.shape=ef);let ev=ih(w),eg=e=>{this.manager.actions.stop({event:e})},em=iz(ev);if(ee&&ev.addEventListener("resize",eg),"idle"===r1(()=>g.status)&&requestAnimationFrame(()=>g.status="dragging"),Q){let e,t;eh.observe(Q),(e=new MutationObserver(e=>{let t=!1;for(let r of e){if(r.target!==b){t=!0;continue}if("attributes"!==r.type)continue;let e=r.attributeName;if(e.startsWith("aria-")||aY.includes(e))continue;let n=b.getAttribute(e);if("style"===e){if(an(b)&&an(Q)){let e=b.style;for(let t of Array.from(Q.style))""===e.getPropertyValue(t)&&Q.style.removeProperty(t);for(let t of Array.from(e)){if(aK.includes(t)||t.startsWith(aU))continue;let r=e.getPropertyValue(t);Q.style.setProperty(t,r)}}}else null!==n?Q.setAttribute(e,n):Q.removeAttribute(e)}t&&Z&&Q.replaceChildren(...b.cloneNode(!0).childNodes)})).observe(b,{attributes:!0,subtree:!0,childList:!0}),s=e,(t=new MutationObserver(e=>{for(let t of e)if(0!==t.addedNodes.length)for(let e of Array.from(t.addedNodes)){if(e.contains(b)&&b.nextElementSibling!==Q){b.insertAdjacentElement("afterend",Q),iR(w);return}if(e.contains(Q)&&Q.previousElementSibling!==b){Q.insertAdjacentElement("beforebegin",b),iR(w);return}}b.isConnected&&Q.isConnected&&b.nextElementSibling!==Q&&(b.insertAdjacentElement("afterend",Q),iR(w))})).observe(b.ownerDocument.body,{childList:!0,subtree:!0}),c=t}let eb=null==(a=p.dragOperation.source)?void 0:a.id,e_=()=>{var e;if(!ee||null==eb)return;let t=p.registry.draggables.get(eb),r=null!=(e=null==t?void 0:t.handle)?e:null==t?void 0:t.element;ig(r)&&r.focus()},ek=()=>{var e;if(null==s||s.disconnect(),null==c||c.disconnect(),eh.disconnect(),ev.removeEventListener("resize",eg),iN(w)&&(w.removeEventListener("beforetoggle",a0),w.removeAttribute("popover")),w.removeAttribute(aG),O.reset(),u&&a1(b))for(let[t,r]of Array.from(b.cells).entries())r.style.width=null!=(e=u[t])?e:"";g.status="idle";let t=null!=d.current.translate,r=f.status.dragging;Q&&(!r&&t||Q.parentElement!==w.parentElement)&&w.isConnected&&Q.replaceWith(w),null==Q||Q.remove()},ex=null==h?void 0:h.dropAnimation,ey=this,ew=nB(()=>{var e,t,r;let{transform:n,status:o}=f;if((n.x||n.y||d.current.translate)&&o.dragging){let o=null!=(e=y.translate)?e:{x:0,y:0},i={x:n.x/I.scaleX+o.x,y:n.y/I.scaleY+o.y},a=d.current.translate,l=r1(()=>f.modifiers),c=r1(()=>{var e;return null==(e=f.shape)?void 0:e.current}),u=null==h?void 0:h.keyboardTransition,p=ee&&!em&&null!==u?`${null!=(t=null==u?void 0:u.duration)?t:250}ms ${null!=(r=null==u?void 0:u.easing)?r:"cubic-bezier(0.25, 1, 0.5, 1)"}`:"0ms linear";if(O.set({transition:V?`${V}, translate ${p}`:`translate ${p}`,translate:`${i.x}px ${i.y}px 0`},aU),null==s||s.takeRecords(),c&&c!==ef&&a&&!l.length){let e=oe.delta(i,a);f.shape=ot.from(c.boundingRectangle).translate(e.x*I.scaleX,e.y*I.scaleY)}else f.shape=new ar(w);d.current.translate=i}},function(){if(f.status.dropped){this.dispose(),g.status="dropping";let e=(null==_?void 0:_.dropAnimation)!==void 0?_.dropAnimation:void 0!==ey.dropAnimation?ey.dropAnimation:ex,t=d.current.translate,r=null!=t;if(t||b===w||(t={x:0,y:0}),!t||null===e)return void ek();p.renderer.rendering.then(()=>{!function(e){var t,r,n,o;let{animation:i}=e;if("function"==typeof i)return Promise.resolve(i({source:e.source,element:e.element,feedbackElement:e.feedbackElement,placeholder:e.placeholder,translate:e.translate,moved:e.moved})).then(()=>{e.cleanup(),requestAnimationFrame(e.restoreFocus)});let{duration:a=250,easing:l="ease"}=null!=i?i:{};iR(e.feedbackElement);let[,s]=null!=(t=ic(e.feedbackElement,e=>"translate"in e))?t:[];null==s||s.pause();let c=null!=(r=e.placeholder)?r:e.element,u={frameTransform:aQ(e.feedbackElement,c)?null:void 0},d=new ar(e.feedbackElement,u),p=null!=(n=i0(iZ(e.feedbackElement).translate))?n:e.translate,h=new ar(c,u),f=ot.delta(d,h,e.alignment),v={x:p.x-f.x,y:p.y-f.y},g=Math.round(d.intrinsicHeight)!==Math.round(h.intrinsicHeight)?{minHeight:[`${d.intrinsicHeight}px`,`${h.intrinsicHeight}px`],maxHeight:[`${d.intrinsicHeight}px`,`${h.intrinsicHeight}px`]}:{},m=Math.round(d.intrinsicWidth)!==Math.round(h.intrinsicWidth)?{minWidth:[`${d.intrinsicWidth}px`,`${h.intrinsicWidth}px`],maxWidth:[`${d.intrinsicWidth}px`,`${h.intrinsicWidth}px`]}:{};e.styles.set({transition:e.transition},aU),e.feedbackElement.setAttribute(aV,""),null==(o=e.getElementMutationObserver())||o.takeRecords(),i8({element:e.feedbackElement,keyframes:ah(ay(ay({},g),m),av({translate:[`${p.x}px ${p.y}px 0`,`${v.x}px ${v.y}px 0`]})),options:{duration:iz(ih(e.feedbackElement))?0:e.moved||e.feedbackElement!==e.element?a:0,easing:l}}).then(()=>{e.feedbackElement.removeAttribute(aV),null==s||s.finish(),e.cleanup(),requestAnimationFrame(e.restoreFocus)})}({source:g,element:b,feedbackElement:w,placeholder:Q,translate:t,moved:r,transition:D,alignment:g.alignment,styles:O,animation:null!=e?e:void 0,getElementMutationObserver:()=>s,cleanup:ek,restoreFocus:e_})})}});return()=>{ek(),ew()}},aA(tE,4,"overlay",tz,a2,tC),aC(tE,a2),a2.configure=oD(a2),tD=[nL],tL=i2.Forward,tO=[nL],tT=i2.Reverse;var a4=class{constructor(){aD(this,t$,aM(tF,8,this,!0)),aM(tF,11,this),aD(this,tB,aM(tF,12,this,!0)),aM(tF,15,this)}isLocked(e){return e!==i2.Idle&&(null==e?!0===this[i2.Forward]&&!0===this[i2.Reverse]:!0===this[e])}unlock(e){e!==i2.Idle&&(this[e]=!1)}};tF=aS(null),t$=new WeakMap,tB=new WeakMap,aA(tF,4,tL,tD,a4,t$),aA(tF,4,tT,tO,a4,tB),aC(tF,a4);var a3=[i2.Forward,i2.Reverse],a5=class{constructor(){this.x=new a4,this.y=new a4}isLocked(){return this.x.isLocked()&&this.y.isLocked()}},a6=class extends oF{constructor(e){super(e);let t=nt(new a5),r=null;this.signal=t,nu(()=>{let{status:n}=e.dragOperation;if(!n.initialized){r=null,t.value=new a5;return}let{delta:o}=e.dragOperation.position;if(r){let e={x:a8(o.x,r.x),y:a8(o.y,r.y)},n=t.peek();rJ(()=>{for(let t of oi)for(let r of a3)e[t]===r&&n[t].unlock(r);t.value=n})}r=o})}get current(){return this.signal.peek()}};function a8(e,t){return Math.sign(e-t)}var a9=class extends(tR=o$,tN=[nL],tR){constructor(e){super(e),aD(this,tH,aM(tW,8,this,!1)),aM(tW,11,this),aD(this,tq),aD(this,tX,()=>{if(!aT(this,tq))return;let{element:e,by:t}=aT(this,tq);t.y&&(e.scrollTop+=t.y),t.x&&(e.scrollLeft+=t.x)}),this.scroll=(e,t)=>{var r;if(this.disabled)return!1;let n=this.getScrollableElements();if(!n)return aL(this,tq,void 0),!1;let{position:o}=this.manager.dragOperation,i=null==o?void 0:o.current;if(i){let{by:o}=null!=e?e:{},a=o?{x:a7(o.x),y:a7(o.y)}:void 0,l=a?void 0:this.scrollIntentTracker.current;if(null==l?void 0:l.isLocked())return!1;for(let e of n){let n=function(e,t){let{isTop:r,isBottom:n,isLeft:o,isRight:i,position:a}=iH(e),{x:l,y:s}=null!=t?t:{x:0,y:0},c=!r&&a.current.y+s>0,u=!n&&a.current.y+s<a.max.y,d=!o&&a.current.x+l>0,p=!i&&a.current.x+l<a.max.x;return{top:c,bottom:u,left:d,right:p,x:d||p,y:c||u}}(e,o);if(n.x||n.y){let{speed:n,direction:s}=function(e,t,r,n=25,o=i4,i=i3){let{x:a,y:l}=t,{rect:s,isTop:c,isBottom:u,isLeft:d,isRight:p}=iH(e),h=iQ(e),f=i1(iZ(e,!0)),v=null!==f&&(null==f?void 0:f.scaleX)<0,g=null!==f&&(null==f?void 0:f.scaleY)<0,m=new ot(s.left*h.scaleX+h.x,s.top*h.scaleY+h.y,s.width*h.scaleX,s.height*h.scaleY),b={x:0,y:0},_={x:0,y:0},k={height:m.height*o.y,width:m.width*o.x};return k.height>0&&(!c||g&&!u)&&l<=m.top+k.height&&(null==r?void 0:r.y)!==1&&a>=m.left-i.x&&a<=m.right+i.x?(b.y=g?1:-1,_.y=n*Math.abs((m.top+k.height-l)/k.height)):k.height>0&&(!u||g&&!c)&&l>=m.bottom-k.height&&(null==r?void 0:r.y)!==-1&&a>=m.left-i.x&&a<=m.right+i.x&&(b.y=g?-1:1,_.y=n*Math.abs((m.bottom-k.height-l)/k.height)),k.width>0&&(!p||v&&!d)&&a>=m.right-k.width&&(null==r?void 0:r.x)!==-1&&l>=m.top-i.y&&l<=m.bottom+i.y?(b.x=v?-1:1,_.x=n*Math.abs((m.right-k.width-a)/k.width)):k.width>0&&(!d||v&&!p)&&a<=m.left+k.width&&(null==r?void 0:r.x)!==1&&l>=m.top-i.y&&l<=m.bottom+i.y&&(b.x=v?1:-1,_.x=n*Math.abs((m.left+k.width-a)/k.width)),{direction:b,speed:_}}(e,i,a,null==t?void 0:t.acceleration,null==t?void 0:t.threshold);if(l)for(let e of oi)l[e].isLocked(s[e])&&(n[e]=0,s[e]=0);if(s.x||s.y){let{x:t,y:i}=null!=o?o:s,a=t*n.x,l=i*n.y;if(a||l){let t=null==(r=aT(this,tq))?void 0:r.by;if(this.autoScrolling&&t&&(t.x&&!a||t.y&&!l))continue;return aL(this,tq,{element:e,by:{x:a,y:l}}),iX.schedule(aT(this,tX)),!0}}}}}return aL(this,tq,void 0),!1};let t=null,r=null,n=nT(()=>{let{position:r,source:n}=e.dragOperation;if(!r)return null;let o=function e(t,{x:r,y:n}){var o;let i=t.elementFromPoint(r,n);if((null==(o=i)?void 0:o.tagName)==="IFRAME"){let{contentDocument:t}=i;if(t){let{left:o,top:a}=i.getBoundingClientRect();return e(t,{x:r-o,y:n-a})}}return i}(iS(null==n?void 0:n.element),r.current);return o&&(t=o),null!=o?o:t}),o=nT(()=>{let t=n.value,{documentElement:o}=ib(t);if(!t||t===o){let{target:t}=e.dragOperation,n=null==t?void 0:t.element;if(n){let e=iJ(n,{excludeElement:!1});return r=e,e}}if(t){let e=iJ(t,{excludeElement:!1});return this.autoScrolling&&r&&e.size<(null==r?void 0:r.size)?r:(r=e,e)}return r=null,null},nD);this.getScrollableElements=()=>o.value,this.scrollIntentTracker=new a6(e),this.destroy=e.monitor.addEventListener("dragmove",t=>{!this.disabled&&!t.defaultPrevented&&aa(e.dragOperation.activatorEvent)&&t.by&&this.scroll({by:t.by})&&t.preventDefault()})}};function a7(e){return e>0?i2.Forward:e<0?i2.Reverse:i2.Idle}tW=aS(tR),tH=new WeakMap,tq=new WeakMap,tX=new WeakMap,aA(tW,4,"autoScrolling",tN,a9,tH),aC(tW,a9);var le=new class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;for(let t of(this.pending=!1,this.tasks=new Set,this.resolvers=new Set,e))t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}}(e=>{"function"==typeof requestAnimationFrame?requestAnimationFrame(e):e()}),lt=class extends oF{constructor(e,t){super(e,t);let r=e.registry.plugins.get(a9);if(!r)throw Error("AutoScroller plugin depends on Scroller plugin");this.destroy=nu(()=>{var t,n,o;if(this.disabled)return;let{position:i,status:a}=e.dragOperation;if(a.dragging){let e={acceleration:null==(t=this.options)?void 0:t.acceleration,threshold:"number"==typeof(null==(n=this.options)?void 0:n.threshold)?{x:this.options.threshold,y:this.options.threshold}:null==(o=this.options)?void 0:o.threshold};if(r.scroll(void 0,e)){r.autoScrolling=!0;let t=setInterval(()=>le.schedule(()=>r.scroll(void 0,e)),10);return()=>{clearInterval(t)}}r.autoScrolling=!1}})}};lt.configure=oD(lt);var lr={capture:!0,passive:!0},ln=class extends o${constructor(e){super(e),aD(this,tV),this.handleScroll=()=>{null==aT(this,tV)&&aL(this,tV,setTimeout(()=>{this.manager.collisionObserver.forceUpdate(!1),aL(this,tV,void 0)},50))};let{dragOperation:t}=this.manager;this.destroy=nu(()=>{var e,r,n;if(t.status.dragging){let o=null!=(n=null==(r=null==(e=t.source)?void 0:e.element)?void 0:r.ownerDocument)?n:document;return o.addEventListener("scroll",this.handleScroll,lr),()=>{o.removeEventListener("scroll",this.handleScroll,lr)}}})}};tV=new WeakMap;var lo=class extends oF{constructor(e){super(e),this.manager=e;let t=e.registry.plugins.get(aH),r=null==t?void 0:t.register("* { user-select: none !important; -webkit-user-select: none !important; }");if(this.destroy=nu(()=>{let{dragOperation:e}=this.manager;if(e.status.initialized)return li(),document.addEventListener("selectionchange",li,{capture:!0}),()=>{document.removeEventListener("selectionchange",li,{capture:!0})}}),r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}}};function li(){var e;null==(e=document.getSelection())||e.removeAllRanges()}var la=Object.freeze({offset:10,keyboardCodes:{start:["Space","Enter"],cancel:["Escape"],end:["Space","Enter","Tab"],up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"]},preventActivation(e,t){var r;let n=null!=(r=t.handle)?r:t.element;return e.target!==n}}),ll=class extends o2{constructor(e,t){super(e),this.manager=e,this.options=t,aD(this,tU,[]),this.listeners=new iM,this.handleSourceKeyDown=(e,t,r)=>{if(this.disabled||e.defaultPrevented||!ai(e.target)||t.disabled)return;let{keyboardCodes:n=la.keyboardCodes,preventActivation:o=la.preventActivation}=null!=r?r:{};!n.start.includes(e.code)||!this.manager.dragOperation.status.idle||null!=o&&o(e,t)||this.handleStart(e,t,r)}}bind(e,t=this.options){return nu(()=>{var r;let n=null!=(r=e.handle)?r:e.element,o=r=>{aa(r)&&this.handleSourceKeyDown(r,e,t)};if(n)return n.addEventListener("keydown",o),()=>{n.removeEventListener("keydown",o)}})}handleStart(e,t,r){let{element:n}=t;if(!n)throw Error("Source draggable does not have an associated element");e.preventDefault(),e.stopImmediatePropagation(),i5(n);let{center:o}=new ar(n);if(this.manager.actions.start({event:e,coordinates:{x:o.x,y:o.y},source:t}).signal.aborted)return this.cleanup();this.sideEffects();let i=ib(n),a=[this.listeners.bind(i,[{type:"keydown",listener:e=>this.handleKeyDown(e,t,r),options:{capture:!0}}])];aT(this,tU).push(...a)}handleKeyDown(e,t,r){let{keyboardCodes:n=la.keyboardCodes}=null!=r?r:{};if(ls(e,[...n.end,...n.cancel])){e.preventDefault();let t=ls(e,n.cancel);this.handleEnd(e,t);return}ls(e,n.up)?this.handleMove("up",e):ls(e,n.down)&&this.handleMove("down",e),ls(e,n.left)?this.handleMove("left",e):ls(e,n.right)&&this.handleMove("right",e)}handleEnd(e,t){this.manager.actions.stop({event:e,canceled:t}),this.cleanup()}handleMove(e,t){var r,n;let{shape:o}=this.manager.dragOperation,i=t.shiftKey?5:1,a={x:0,y:0},l=null!=(n=null==(r=this.options)?void 0:r.offset)?n:la.offset;if("number"==typeof l&&(l={x:l,y:l}),o){switch(e){case"up":a={x:0,y:-l.y*i};break;case"down":a={x:0,y:l.y*i};break;case"left":a={x:-l.x*i,y:0};break;case"right":a={x:l.x*i,y:0}}(a.x||a.y)&&(t.preventDefault(),this.manager.actions.move({event:t,by:a}))}}sideEffects(){let e=this.manager.registry.plugins.get(lt);(null==e?void 0:e.disabled)===!1&&(e.disable(),aT(this,tU).push(()=>{e.enable()}))}cleanup(){aT(this,tU).forEach(e=>e()),aL(this,tU,[])}destroy(){this.cleanup(),this.listeners.clear()}};function ls(e,t){return t.includes(e.code)}tU=new WeakMap,ll.configure=oD(ll),ll.defaults=la;var lc=class extends o3{constructor(){super(...arguments),aD(this,tG)}onEvent(e){switch(e.type){case"pointerdown":aL(this,tG,ik(e));break;case"pointermove":if(!aT(this,tG))return;let{x:t,y:r}=ik(e),n={x:t-aT(this,tG).x,y:r-aT(this,tG).y},{tolerance:o}=this.options;if(o&&on(n,o))return void this.abort();on(n,this.options.value)&&this.activate(e);break;case"pointerup":this.abort()}}abort(){aL(this,tG,void 0)}};tG=new WeakMap;var lu=class extends o3{constructor(){super(...arguments),aD(this,tZ),aD(this,tY)}onEvent(e){switch(e.type){case"pointerdown":aL(this,tY,ik(e)),aL(this,tZ,setTimeout(()=>this.activate(e),this.options.value));break;case"pointermove":if(!aT(this,tY))return;let{x:t,y:r}=ik(e);on({x:t-aT(this,tY).x,y:r-aT(this,tY).y},this.options.tolerance)&&this.abort();break;case"pointerup":this.abort()}}abort(){aT(this,tZ)&&(clearTimeout(aT(this,tZ)),aL(this,tY,void 0),aL(this,tZ,void 0))}};tZ=new WeakMap,tY=new WeakMap;var ld=class{};ld.Delay=lu,ld.Distance=lc;var lp=Object.freeze({activationConstraints(e,t){var r;let{pointerType:n,target:o}=e;if(!("mouse"===n&&ai(o)&&(t.handle===o||(null==(r=t.handle)?void 0:r.contains(o)))))return"touch"===n?[new ld.Delay({value:250,tolerance:5})]:function(e){var t;if(!ai(e))return!1;let{tagName:r}=e;return"INPUT"===r||"TEXTAREA"===r||(t=e).hasAttribute("contenteditable")&&"false"!==t.getAttribute("contenteditable")}(o)&&!e.defaultPrevented?[new ld.Delay({value:200,tolerance:0})]:[new ld.Delay({value:200,tolerance:10}),new ld.Distance({value:5})]},preventActivation(e,t){var r;let{target:n}=e;return!(n===t.element||n===t.handle||!ai(n)||(null==(r=t.handle)?void 0:r.contains(n)))&&!!n.closest(`
      input:not([disabled]),
      select:not([disabled]),
      textarea:not([disabled]),
      button:not([disabled]),
      a[href],
      [contenteditable]:not([contenteditable="false"])
    `)}}),lh=class extends o2{constructor(e,t){super(e),this.manager=e,this.options=t,aD(this,tK,new Set),this.listeners=new iM,this.latest={event:void 0,coordinates:void 0},this.handleMove=()=>{let{event:e,coordinates:t}=this.latest;e&&t&&this.manager.actions.move({event:e,to:t})},this.handleCancel=this.handleCancel.bind(this),this.handlePointerUp=this.handlePointerUp.bind(this),this.handleKeyDown=this.handleKeyDown.bind(this)}activationConstraints(e,t,r=this.options){let{activationConstraints:n=lp.activationConstraints}=null!=r?r:{};return"function"==typeof n?n(e,t):n}bind(e,t=this.options){return nu(()=>{var r,n;let o=new AbortController,{signal:i}=o,a=r=>{(function(e){if(!e)return!1;let{PointerEvent:t}=ih(e.target);return e instanceof t})(r)&&this.handlePointerDown(r,e,t)},l=[null!=(r=e.handle)?r:e.element];for(let r of((null==t?void 0:t.activatorElements)&&(l=Array.isArray(t.activatorElements)?t.activatorElements:t.activatorElements(e)),l)){r&&(!(n=r.ownerDocument.defaultView)||lg.has(n)||(n.addEventListener("touchmove",lv,{capture:!1,passive:!1}),lg.add(n)),r.addEventListener("pointerdown",a,{signal:i}))}return()=>o.abort()})}handlePointerDown(e,t,r){if(this.disabled||!e.isPrimary||0!==e.button||!ai(e.target)||t.disabled||"sensor"in e||!this.manager.dragOperation.status.idle)return;let{preventActivation:n=lp.preventActivation}=null!=r?r:{};if(null==n?void 0:n(e,t))return;let{target:o}=e,i=ig(o)&&o.draggable&&"true"===o.getAttribute("draggable"),a=iQ(t.element),{x:l,y:s}=ik(e);this.initialCoordinates={x:l*a.scaleX+a.x,y:s*a.scaleY+a.y};let c=this.activationConstraints(e,t,r);e.sensor=this;let u=new o4(c,e=>this.handleStart(t,e));u.signal.onabort=()=>this.handleCancel(e),u.onEvent(e),this.controller=u;let d=function e(t=document,r=new Set){if(r.has(t))return[];r.add(t);let n=[t];for(let o of Array.from(t.querySelectorAll("iframe, frame")))try{let t=o.contentDocument;t&&!r.has(t)&&n.push(...e(t,r))}catch(e){}try{let o=t.defaultView;if(o&&o!==window.top){let i=o.parent;i&&i.document&&i.document!==t&&n.push(...e(i.document,r))}}catch(e){}return n}(),p=this.listeners.bind(d,[{type:"pointermove",listener:e=>this.handlePointerMove(e,t)},{type:"pointerup",listener:this.handlePointerUp,options:{capture:!0}},{type:"pointercancel",listener:this.handleCancel},{type:"dragstart",listener:i?this.handleCancel:lf,options:{capture:!0}}]),h=()=>{p(),this.initialCoordinates=void 0};aT(this,tK).add(h)}handlePointerMove(e,t){var r,n;if((null==(r=this.controller)?void 0:r.activated)===!1){null==(n=this.controller)||n.onEvent(e);return}if(this.manager.dragOperation.status.dragging){let r=ik(e),n=iQ(t.element);r.x=r.x*n.scaleX+n.x,r.y=r.y*n.scaleY+n.y,e.preventDefault(),e.stopPropagation(),this.latest.event=e,this.latest.coordinates=r,iX.schedule(this.handleMove)}}handlePointerUp(e){let{status:t}=this.manager.dragOperation;if(!t.idle){e.preventDefault(),e.stopPropagation();let r=!t.initialized;this.manager.actions.stop({event:e,canceled:r})}this.cleanup()}handleKeyDown(e){"Escape"===e.key&&(e.preventDefault(),this.handleCancel(e))}handleStart(e,t){let{manager:r,initialCoordinates:n}=this;if(!n||!r.dragOperation.status.idle||t.defaultPrevented)return;if(r.actions.start({coordinates:n,event:t,source:e}).signal.aborted)return this.cleanup();t.preventDefault();let o=ib(t.target).body;try{o.setPointerCapture(t.pointerId)}catch(e){this.handleCancel(t);return}let i=ai(t.target)?[t.target,o]:o,a=this.listeners.bind(i,[{type:"touchmove",listener:lf,options:{passive:!1}},{type:"click",listener:lf},{type:"contextmenu",listener:lf},{type:"keydown",listener:this.handleKeyDown}]);aT(this,tK).add(a)}handleCancel(e){let{dragOperation:t}=this.manager;t.status.initialized&&this.manager.actions.stop({event:e,canceled:!0}),this.cleanup()}cleanup(){let{controller:e}=this;this.controller=void 0,e&&!e.signal.aborted&&e.abort(),this.latest={event:void 0,coordinates:void 0},aT(this,tK).forEach(e=>e()),aT(this,tK).clear()}destroy(){this.cleanup(),this.listeners.clear()}};function lf(e){e.preventDefault()}function lv(){}tK=new WeakMap,lh.configure=oD(lh),lh.defaults=lp;var lg=new WeakSet,lm=[],lb=[aR,lt,aq,a2,lo],l_=[lh,ll],lk=class extends ie{constructor(e={}){let t=o7(e.plugins,lb),r=o7(e.sensors,l_),n=o7(e.modifiers,lm);super(ah(ay({},e),av({plugins:[ln,a9,aH,...t],sensors:r,modifiers:n})))}},lx=class extends(t0=oV,tQ=[nL],tJ=[nL],t0){constructor(e,t){var{element:r,effects:n=()=>[],handle:o}=e;super(ay({effects:()=>[...n(),()=>{var e,t;let{manager:r}=this;if(!r)return;let n=(null!=(t=null==(e=this.sensors)?void 0:e.map(oL))?t:[...r.sensors]).map(e=>{let t=e instanceof o2?e:r.registry.register(e.plugin),n=e instanceof o2?void 0:e.options;return t.bind(this,n)});return function(){n.forEach(e=>e())}}]},aI(e,["element","effects","handle"])),t),aD(this,t2,aM(t1,8,this)),aM(t1,11,this),aD(this,t4,aM(t1,12,this)),aM(t1,15,this),this.element=r,this.handle=o}};t1=aS(t0),t2=new WeakMap,t4=new WeakMap,aA(t1,4,"handle",tQ,lx,t2),aA(t1,4,"element",tJ,lx,t4),aC(t1,lx);var ly=class extends(t6=oU,t5=[nL],t3=[nL],t6){constructor(e,t){var{element:r,effects:n=()=>[]}=e,o=aI(e,["element","effects"]);let{collisionDetector:i=ac}=o,a=e=>{let{manager:t,element:r}=this;if(!r||null===e){this.shape=void 0;return}if(!t)return;let n=new ar(r),o=r1(()=>this.shape);return n&&(null==o?void 0:o.equals(n))?o:(this.shape=n,n)},l=nt(!1);super(ah(ay({},o),av({collisionDetector:i,effects:()=>[...n(),()=>{let{element:e,manager:t}=this;if(!t)return;let{dragOperation:r}=t,{source:n}=r;l.value=!!(n&&r.status.initialized&&e&&!this.disabled&&this.accepts(n))},()=>{let{element:e}=this;if(l.value&&e){let t=new iB(e,a);return()=>{t.disconnect(),this.shape=void 0}}},()=>{var e;if(null==(e=this.manager)?void 0:e.dragOperation.status.initialized)return()=>{this.shape=void 0}}]})),t),aD(this,rr),aD(this,t9,aM(t8,8,this)),aM(t8,11,this),aD(this,rn,aM(t8,12,this)),aM(t8,15,this),this.element=r,this.refreshShape=()=>a()}set element(e){aL(this,rr,e,rt)}get element(){var e;return null!=(e=this.proxy)?e:aT(this,rr,re)}};t8=aS(t6),t9=new WeakMap,rr=new WeakSet,rn=new WeakMap,re=(t7=aA(t8,20,"#element",t5,rr,t9)).get,rt=t7.set,aA(t8,4,"proxy",t3,ly,rn),aC(t8,ly);var lw=e.i(74080);function lI(e){var t;if(null!=e)return null!=e&&"object"==typeof e&&"current"in e?null!=(t=e.current)?t:void 0:e}var lS="u">typeof window&&void 0!==window.document&&void 0!==window.document.createElement?rb.useLayoutEffect:rb.useEffect;function lz(e,t){let r,n=(0,rb.useRef)(new Map),o=(r=(0,rb.useState)(0)[1],(0,rb.useCallback)(()=>{r(e=>e+1)},[r]));return lS(()=>e?nu(()=>{var r;let i=!1,a=!1;for(let o of n.current){let[l]=o,s=r1(()=>o[1]),c=e[l];s!==c&&(i=!0,n.current.set(l,c),a=null!=(r=null==t?void 0:t(l,s,c))&&r)}i&&(a?queueMicrotask(()=>(0,lw.flushSync)(o)):o())}):void n.current.clear(),[e]),(0,rb.useMemo)(()=>e?new Proxy(e,{get(e,t){let r=e[t];return n.current.set(t,r),r}}):e,[e])}function lj(e,t){e()}function lE(e){let t=(0,rb.useRef)(e);return lS(()=>{t.current=e},[e]),t}function lC(e,t,r=rb.useEffect,n=Object.is){let o=(0,rb.useRef)(e);r(()=>{let r=o.current;n(e,r)||(o.current=e,t(e,r))},[t,e])}function lM(e,t){let r=(0,rb.useRef)(lI(e));lS(()=>{let n=lI(e);n!==r.current&&(r.current=n,t(n))})}var lA=Object.defineProperty,lP=Object.defineProperties,lO=Object.getOwnPropertyDescriptors,lT=Object.getOwnPropertySymbols,lD=Object.prototype.hasOwnProperty,lL=Object.prototype.propertyIsEnumerable,lF=(e,t,r)=>t in e?lA(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,l$=(e,t)=>{for(var r in t||(t={}))lD.call(t,r)&&lF(e,r,t[r]);if(lT)for(var r of lT(t))lL.call(t,r)&&lF(e,r,t[r]);return e},lB=new lk,lN=(0,rb.createContext)(lB),lR=(0,rb.memo)((0,rb.forwardRef)(({children:e},t)=>{let[r,n]=(0,rb.useState)(0),o=(0,rb.useRef)(null),i=(0,rb.useRef)(null),a=(0,rb.useMemo)(()=>({renderer:{get rendering(){var e;return null!=(e=o.current)?e:Promise.resolve()}},trackRendering(e){o.current||(o.current=new Promise(e=>{i.current=e})),(0,rb.startTransition)(()=>{e(),n(e=>e+1)})}}),[]);return lS(()=>{var e;null==(e=i.current)||e.call(i),o.current=null},[e,r]),(0,rb.useImperativeHandle)(t,()=>a),null})),lW=[void 0,nD];function lH(e){let t;var r,{children:n,onCollision:o,onBeforeDragStart:i,onDragStart:a,onDragMove:l,onDragOver:s,onDragEnd:c}=e,u=((e,t)=>{var r={};for(var n in e)lD.call(e,n)&&0>t.indexOf(n)&&(r[n]=e[n]);if(null!=e&&lT)for(var n of lT(e))0>t.indexOf(n)&&lL.call(e,n)&&(r[n]=e[n]);return r})(e,["children","onCollision","onBeforeDragStart","onDragStart","onDragMove","onDragOver","onDragEnd"]);let d=(0,rb.useRef)(null),{plugins:p,modifiers:h,sensors:f}=u,v=o7(p,lb),g=o7(f,l_),m=o7(h,lm),b=lE(i),_=lE(a),k=lE(s),x=lE(l),y=lE(c),w=lE(o),I=(r=()=>{var e;return null!=(e=u.manager)?e:new lk(u)},(t=(0,rb.useRef)(null)).current||(t.current=r()),(0,rb.useInsertionEffect)(()=>()=>{var e;return null==(e=t.current)?void 0:e.destroy()},[]),t.current);return(0,rb.useEffect)(()=>{if(!d.current)throw Error("Renderer not found");let{renderer:e,trackRendering:t}=d.current,{monitor:r}=I;I.renderer=e;let n=[r.addEventListener("beforedragstart",e=>{let r=b.current;r&&t(()=>r(e,I))}),r.addEventListener("dragstart",e=>{var t;return null==(t=_.current)?void 0:t.call(_,e,I)}),r.addEventListener("dragover",e=>{let r=k.current;r&&t(()=>r(e,I))}),r.addEventListener("dragmove",e=>{let r=x.current;r&&t(()=>r(e,I))}),r.addEventListener("dragend",e=>{let r=y.current;r&&t(()=>r(e,I))}),r.addEventListener("collision",e=>{var t;return null==(t=w.current)?void 0:t.call(w,e,I)})];return()=>n.forEach(e=>e())},[I]),lC(v,()=>I&&(I.plugins=v),...lW),lC(g,()=>I&&(I.sensors=g),...lW),lC(m,()=>I&&(I.modifiers=m),...lW),(0,rm.jsxs)(lN.Provider,{value:I,children:[(0,rm.jsx)(lR,{ref:d,children:n}),n]})}function lq(){return(0,rb.useContext)(lN)}function lX(e){var t;let r=null!=(t=lq())?t:void 0,[n]=(0,rb.useState)(()=>e(r));return n.manager!==r&&(n.manager=r),lS(n.register,[r,n]),n}function lV(e,t,r){return"isDragSource"===e&&!r&&!!t}var lU=Object.create,lG=Object.defineProperty,lZ=Object.getOwnPropertyDescriptor,lY=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),lK=e=>{throw TypeError(e)},lJ=["class","method","getter","setter","accessor","field","value","get","set"],lQ=e=>void 0!==e&&"function"!=typeof e?lK("Function expected"):e,l0=(e,t,r,n,o)=>({kind:lJ[e],name:t,metadata:n,addInitializer:e=>r._?lK("Already initialized"):o.push(lQ(e||null))}),l1=(e,t,r,n,o,i)=>{for(var a,l,s,c=7&t,u=lJ[c+5],d=e[2]||(e[2]=[]),p=lZ(o=o.prototype,r),h=n.length-1;h>=0;h--)(s=l0(c,r,l={},e[3],d)).static=!1,s.private=!1,(s.access={has:e=>r in e}).get=e=>e[r],a=(0,n[h])(p[u],s),l._=1,lQ(a)&&(p[u]=a);return p&&lG(o,r,p),o},l2=(e,t,r)=>t.has(e)||lK("Cannot "+r),l4=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,r){return new e(t.x-r.x,t.y-r.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:r}){return new e(t,r)}},l3=class extends(ra=nN,ri=[nF],ro=[nF],ra){constructor(e){let t;super(l4.from(e),(e,t)=>l4.equals(e,t)),((e,t)=>{for(var r=0,n=e[2],o=n&&n.length;r<o;r++)n[r].call(t)})(rs,this),(t=rl).has(this)?lK("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(this):t.set(this,0),this.velocity={x:0,y:0}}get delta(){return l4.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let r={x:e.x-t.x,y:e.y-t.y};return r.x||r.y?Math.abs(r.x)>Math.abs(r.y)?r.x>0?"right":"left":r.y>0?"down":"up":null}get current(){return super.current}set current(e){let t,{current:r}=this,n=l4.from(e),o={x:n.x-r.x,y:n.y-r.y},i=Date.now(),a=i-(l2(this,t=rl,"read from private field"),t.get(this)),l=e=>Math.round(e/a*100);rJ(()=>{let e;l2(this,e=rl,"write to private field"),e.set(this,i),this.velocity={x:l(o.x),y:l(o.y)},super.current=n})}reset(e=this.defaultValue){super.reset(l4.from(e)),this.velocity={x:0,y:0}}};rs=[,,,lU(null!=(f=null==ra?void 0:ra[lY("metadata")])?f:null)],rl=new WeakMap,l1(rs,2,"delta",ri,l3),l1(rs,2,"direction",ro,l3),v=rs,o=lY("metadata"),i=v[3],o in l3?lG(l3,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):l3[o]=i;var l5=((g=l5||{}).Horizontal="x",g.Vertical="y",g);Object.values(l5);var l6=e=>{var t;return null!=(t=(({dragOperation:e,droppable:t})=>{let r=e.position.current;if(!r)return null;let{id:n}=t;return t.shape&&t.shape.containsPoint(r)?{id:n,value:1/l4.distance(t.shape.center,r),type:oQ.PointerIntersection,priority:oJ.High}:null})(e))?t:(({dragOperation:e,droppable:t})=>{let{shape:r}=e;if(!t.shape||!(null==r?void 0:r.current))return null;let n=r.current.intersectionArea(t.shape);if(n){let{position:o}=e,i=l4.distance(t.shape.center,o.current),a=n/(r.current.area+t.shape.area-n);return{id:t.id,value:a/i,type:oQ.ShapeIntersection,priority:oJ.Normal}}return null})(e)};function l8(e){let{collisionDetector:t,data:r,disabled:n,element:o,id:i,accept:a,type:l}=e,s=lX(t=>new ly(lP(l$({},e),lO({register:!1,element:lI(o)})),t)),c=lz(s);return lC(i,()=>s.id=i),lM(o,e=>s.element=e),lC(a,()=>s.accept=a,void 0,nD),lC(t,()=>s.collisionDetector=null!=t?t:l6),lC(r,()=>r&&(s.data=r)),lC(n,()=>s.disabled=!0===n),lC(l,()=>s.type=l),{droppable:c,get isDropTarget(){return c.isDropTarget},ref:(0,rb.useCallback)(e=>{var t,r;(e||null==(t=s.element)||!t.isConnected||(null==(r=s.manager)?void 0:r.dragOperation.status.idle))&&(s.element=null!=e?e:void 0)},[s])}}var l9=Object.create,l7=Object.defineProperty,se=Object.defineProperties,st=Object.getOwnPropertyDescriptor,sr=Object.getOwnPropertyDescriptors,sn=Object.getOwnPropertySymbols,so=Object.prototype.hasOwnProperty,si=Object.prototype.propertyIsEnumerable,sa=e=>{throw TypeError(e)},sl=(e,t,r)=>t in e?l7(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,ss=(e,t)=>{for(var r in t||(t={}))so.call(t,r)&&sl(e,r,t[r]);if(sn)for(var r of sn(t))si.call(t,r)&&sl(e,r,t[r]);return e},sc=["class","method","getter","setter","accessor","field","value","get","set"],su=e=>void 0!==e&&"function"!=typeof e?sa("Function expected"):e,sd=(e,t,r,n,o)=>({kind:sc[e],name:t,metadata:n,addInitializer:e=>r._?sa("Already initialized"):o.push(su(e||null))}),sp=(e,t,r,n)=>{for(var o=0,i=e[t>>1],a=i&&i.length;o<a;o++)1&t?i[o].call(r):n=i[o].call(r,n);return n},sh=(e,t,r,n,o,i)=>{for(var a,l,s,c,u,d=7&t,p=e.length+1,h=sc[d+5],f=e[p-1]=[],v=e[p]||(e[p]=[]),g=(o=o.prototype,st({get[r](){return sv(this,i)},set[r](e){return sm(this,i,e)}},r)),m=n.length-1;m>=0;m--)(c=sd(d,r,s={},e[3],v)).static=!1,c.private=!1,(u=c.access={has:e=>r in e}).get=e=>e[r],u.set=(e,t)=>e[r]=t,l=(0,n[m])({get:g.get,set:g.set},c),s._=1,void 0===l?su(l)&&(g[h]=l):"object"!=typeof l||null===l?sa("Object expected"):(su(a=l.get)&&(g.get=a),su(a=l.set)&&(g.set=a),su(a=l.init)&&f.unshift(a));return g&&l7(o,r,g),o},sf=(e,t,r)=>t.has(e)||sa("Cannot "+r),sv=(e,t,r)=>(sf(e,t,"read from private field"),t.get(e)),sg=(e,t,r)=>t.has(e)?sa("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),sm=(e,t,r,n)=>(sf(e,t,"write to private field"),t.set(e,r),r);function sb(e){return e instanceof sB||e instanceof s$}var s_=class extends oF{constructor(e){super(e);let t=nu(()=>{let{dragOperation:t}=e;if(aa(t.activatorEvent)&&sb(t.source)&&t.status.initialized){let t=e.registry.plugins.get(a9);if(t)return t.disable(),()=>t.enable()}}),r=e.monitor.addEventListener("dragmove",(e,t)=>{queueMicrotask(()=>{if(this.disabled||e.defaultPrevented||!e.nativeEvent)return;let{dragOperation:r}=t;if(!aa(e.nativeEvent)||!sb(r.source)||!r.shape)return;let{actions:n,collisionObserver:o,registry:i}=t,{by:a}=e;if(!a)return;let l=function(e){let{x:t,y:r}=e;return t>0?"right":t<0?"left":r>0?"down":r<0?"up":void 0}(a),{source:s,target:c}=r,{center:u}=r.shape.current,d=[],p=[];rJ(()=>{for(let e of i.droppables){let{id:t}=e;if(!e.accepts(s)||t===(null==c?void 0:c.id)&&sb(e)||!e.element)continue;let r=e.shape,n=new ar(e.element,{getBoundingClientRect:e=>i_(e,void 0,.2)});n.height&&n.width&&("down"==l&&u.y+10<n.center.y||"up"==l&&u.y-10>n.center.y||"left"==l&&u.x-10>n.center.x||"right"==l&&u.x+10<n.center.x)&&(d.push(e),e.shape=n,p.push(()=>e.shape=r))}}),e.preventDefault(),o.disable();let h=o.computeCollisions(d,au);rJ(()=>p.forEach(e=>e()));let[f]=h;if(!f)return;let{id:v}=f,{index:g,group:m}=s.sortable;n.setDropTarget(v).then(()=>{let{source:e,target:t,shape:i}=r;if(!e||!sb(e)||!i)return;let{index:a,group:l,target:s}=e.sortable,c=g!==a||m!==l,u=c?s:null==t?void 0:t.element;if(!u)return;i5(u);let d=new ar(u);if(!d)return;let p=ot.delta(d,ot.from(i.current.boundingRectangle),e.alignment);n.move({by:p}),c?n.setDropTarget(e.id).then(()=>o.enable()):o.enable()})})});this.destroy=()=>{r(),t()}}},sk=Object.defineProperty,sx=Object.defineProperties,sy=Object.getOwnPropertyDescriptors,sw=Object.getOwnPropertySymbols,sI=Object.prototype.hasOwnProperty,sS=Object.prototype.propertyIsEnumerable,sz=(e,t,r)=>t in e?sk(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,sj=(e,t)=>{for(var r in t||(t={}))sI.call(t,r)&&sz(e,r,t[r]);if(sw)for(var r of sw(t))sS.call(t,r)&&sz(e,r,t[r]);return e};function sE(e,t,r){if(t===r)return e;let n=e.slice();return n.splice(r,0,n.splice(t,1)[0]),n}function sC(e){return"initialIndex"in e&&"number"==typeof e.initialIndex&&"index"in e&&"number"==typeof e.index}var sM="__default__";function sA(e,t,r,n){r.insertAdjacentElement(n<t?"afterend":"beforebegin",e)}function sP(e,t){return e.index-t.index}function sO(e){return Array.from(e).sort(sP)}var sT=[s_,class extends oF{constructor(e){super(e);let t=()=>{let t=new Map;for(let r of e.registry.droppables)if(r instanceof sB){let{sortable:e}=r,{group:n}=e,o=t.get(n);o||(o=new Set,t.set(n,o)),o.add(e)}for(let[e,r]of t)t.set(e,new Set(sO(r)));return t},r=[e.monitor.addEventListener("dragover",(e,r)=>{if(this.disabled)return;let{dragOperation:n}=r,{source:o,target:i}=n;if(!sb(o)||!sb(i)||o.sortable===i.sortable)return;let a=t(),l=o.sortable.group===i.sortable.group,s=a.get(o.sortable.group),c=l?s:a.get(i.sortable.group);s&&c&&queueMicrotask(()=>{e.defaultPrevented||r.renderer.rendering.then(()=>{var n,u,d;let p=t();for(let[e,t]of a.entries())for(let[r,o]of Array.from(t).entries())if(o.index!==r||o.group!==e||!(null==(n=p.get(e))?void 0:n.has(o)))return;let h=o.sortable.element,f=i.sortable.element;if(!f||!h||!l&&i.id===o.sortable.group)return;let v=sO(s),g=l?v:sO(c),m=null!=(u=o.sortable.group)?u:sM,b=null!=(d=i.sortable.group)?d:sM,_={[m]:v,[b]:g},k=function(e,t,r){var n,o,i;let a,l,{source:s,target:c,canceled:u}=t.operation;if(!s||!c||u)return"preventDefault"in t&&t.preventDefault(),e;let d=(e,t)=>e===t||"object"==typeof e&&"id"in e&&e.id===t;if(Array.isArray(e)){let n=e.findIndex(e=>d(e,s.id)),o=e.findIndex(e=>d(e,c.id));if(-1===n||-1===o){if(sC(s)){let n=s.initialIndex,o=s.index;return n===o||n<0||n>=e.length?("preventDefault"in t&&t.preventDefault(),e):r(e,n,o)}return e}if(!u&&"index"in s&&"number"==typeof s.index){let t=s.index;if(t!==n)return r(e,n,t)}return r(e,n,o)}let p=Object.entries(e),h=-1,f=-1;for(let[e,t]of p)if(-1===h&&-1!==(h=t.findIndex(e=>d(e,s.id)))&&(a=e),-1===f&&-1!==(f=t.findIndex(e=>d(e,c.id)))&&(l=e),-1!==h&&-1!==f)break;if(-1===h&&sC(s)){let n=s.initialGroup,o=s.initialIndex,i=s.group,a=s.index;if(null==n||null==i||!(n in e)||!(i in e)||n===i&&o===a)return"preventDefault"in t&&t.preventDefault(),e;if(n===i)return sx(sj({},e),sy({[n]:r(e[n],o,a)}));let l=e[n][o];return sx(sj({},e),sy({[n]:[...e[n].slice(0,o),...e[n].slice(o+1)],[i]:[...e[i].slice(0,a),l,...e[i].slice(a)]}))}if(!s.manager)return e;let{dragOperation:v}=s.manager,g=null!=(o=null==(n=v.shape)?void 0:n.current.center)?o:v.position.current;if(null==l&&c.id in e){let t=c.shape&&g.y>c.shape.center.y?e[c.id].length:0;l=c.id,f=t}if(null==a||null==l||a===l&&h===f){if(null!=a&&a===l&&h===f&&sC(s)){let t=null!=s.group&&s.group!==a,n=s.index!==h;if(t||n){let t=null!=(i=s.group)?i:a;if(t in e){if(a===t)return sx(sj({},e),sy({[a]:r(e[a],h,s.index)}));let n=e[a][h];return sx(sj({},e),sy({[a]:[...e[a].slice(0,h),...e[a].slice(h+1)],[t]:[...e[t].slice(0,s.index),n,...e[t].slice(s.index)]}))}}}return"preventDefault"in t&&t.preventDefault(),e}if(a===l)return sx(sj({},e),sy({[a]:r(e[a],h,f)}));let m=+!!(c.shape&&Math.round(g.y)>Math.round(c.shape.center.y)),b=e[a][h];return sx(sj({},e),sy({[a]:[...e[a].slice(0,h),...e[a].slice(h+1)],[l]:[...e[l].slice(0,f+m),b,...e[l].slice(f+m)]}))}(_,e,sE);if(_===k)return;let x=k[b].indexOf(o.sortable),y=k[b].indexOf(i.sortable);r.collisionObserver.disable(),sA(h,x,f,y),rJ(()=>{for(let[e,t]of k[m].entries())t.index=e;if(!l)for(let[e,t]of k[b].entries())t.group=i.sortable.group,t.index=e}),r.actions.setDropTarget(o.id).then(()=>r.collisionObserver.enable())})})}),e.monitor.addEventListener("dragend",(e,r)=>{if(!e.canceled)return;let{dragOperation:n}=r,{source:o}=n;sb(o)&&(o.sortable.initialIndex!==o.sortable.index||o.sortable.initialGroup!==o.sortable.group)&&queueMicrotask(()=>{let e=t(),n=e.get(o.sortable.initialGroup);n&&r.renderer.rendering.then(()=>{for(let[t,r]of e.entries())for(let[e,n]of Array.from(r).entries())if(n.index!==e||n.group!==t)return;let t=sO(n),r=o.sortable.element,i=t[o.sortable.initialIndex],a=null==i?void 0:i.element;i&&a&&r&&(sA(r,i.index,a,o.index),rJ(()=>{for(let[t,r]of e.entries())for(let e of Array.from(r).values())e.index=e.initialIndex,e.group=e.initialGroup}))})})})];this.destroy=()=>{for(let e of r)e()}}}],sD={duration:250,easing:"cubic-bezier(0.25, 1, 0.5, 1)",idle:!1},sL=new nW;ru=[nL],rc=[nL];var sF=class{constructor(e,t){sg(this,rp,sp(rd,8,this)),sp(rd,11,this),sg(this,rh),sg(this,rf),sg(this,rv,sp(rd,12,this)),sp(rd,15,this),sg(this,rg),this.register=()=>(rJ(()=>{var e,t;null==(e=this.manager)||e.registry.register(this.droppable),null==(t=this.manager)||t.registry.register(this.draggable)}),()=>this.unregister()),this.unregister=()=>{rJ(()=>{var e,t;null==(e=this.manager)||e.registry.unregister(this.droppable),null==(t=this.manager)||t.registry.unregister(this.draggable)})},this.destroy=()=>{rJ(()=>{this.droppable.destroy(),this.draggable.destroy()})};var{effects:r=()=>[],group:n,index:o,sensors:i,type:a,transition:l=sD,plugins:s}=e,c=((e,t)=>{var r={};for(var n in e)so.call(e,n)&&0>t.indexOf(n)&&(r[n]=e[n]);if(null!=e&&sn)for(var n of sn(e))0>t.indexOf(n)&&si.call(e,n)&&(r[n]=e[n]);return r})(e,["effects","group","index","sensors","type","transition","plugins"]);let u=o7(s,sT);this.droppable=new sB(c,t,this),this.draggable=new s$(se(ss({},c),sr({plugins:u,effects:()=>[()=>{var e,t,r;let n=null==(e=this.manager)?void 0:e.dragOperation.status;(null==n?void 0:n.initializing)&&this.id===(null==(r=null==(t=this.manager)?void 0:t.dragOperation.source)?void 0:r.id)&&sL.clear(this.manager),(null==n?void 0:n.dragging)&&sL.set(this.manager,this.id,r1(()=>({initialIndex:this.index,initialGroup:this.group})))},()=>{let{index:e,group:t,manager:r}=this,n=sv(this,rf),o=sv(this,rh);(e!==n||t!==o)&&(sm(this,rf,e),sm(this,rh,t),this.animate())},()=>{var e,t;let{target:r}=this,{isDragSource:n}=this.draggable;"move"===(null!=(t=null==(e=this.draggable.pluginConfig(a2))?void 0:e.feedback)?t:"default")&&n&&(this.droppable.disabled=!r)},...r()],type:a,sensors:i})),t,this),sm(this,rg,c.element),this.manager=t,this.index=o,sm(this,rf,o),this.group=n,sm(this,rh,n),this.type=a,this.transition=l}get initialIndex(){var e,t;return null!=(t=null==(e=sL.get(this.manager,this.id))?void 0:e.initialIndex)?t:this.index}get initialGroup(){var e,t;return null!=(t=null==(e=sL.get(this.manager,this.id))?void 0:e.initialGroup)?t:this.group}animate(){r1(()=>{let{manager:e,transition:t}=this,{shape:r}=this.droppable;if(!e)return;let{idle:n}=e.dragOperation.status;r&&t&&(!n||t.idle)&&e.renderer.rendering.then(()=>{let{element:n}=this;if(!n)return;for(let e of n.getAnimations())"transitionProperty"in e&&("transform"===e.transitionProperty||"translate"===e.transitionProperty||"scale"===e.transitionProperty)&&e.cancel();let o=this.refreshShape();if(!o)return;let i={x:r.boundingRectangle.left-o.boundingRectangle.left,y:r.boundingRectangle.top-o.boundingRectangle.top},{translate:a}=iZ(n),l=i9(n,a,!1),s=i9(n,a);if(i.x||i.y){let r=iz(ih(n))?se(ss({},t),sr({duration:0})):t;i8({element:n,keyframes:{translate:[`${l.x+i.x}px ${l.y+i.y}px ${l.z}`,`${s.x}px ${s.y}px ${s.z}`]},options:r}).then(()=>{e.dragOperation.status.dragging||(this.droppable.shape=void 0)})}})})}get manager(){return this.draggable.manager}set manager(e){rJ(()=>{this.draggable.manager=e,this.droppable.manager=e})}set element(e){rJ(()=>{let t=sv(this,rg),r=this.droppable.element,n=this.draggable.element;r&&r!==t||(this.droppable.element=e),n&&n!==t||(this.draggable.element=e),sm(this,rg,e)})}get element(){var e,t;let r=sv(this,rg);if(r)return null!=(t=null!=(e=iC.get(r))?e:r)?t:this.droppable.element}set target(e){this.droppable.element=e}get target(){return this.droppable.element}set source(e){this.draggable.element=e}get source(){return this.draggable.element}get disabled(){return this.draggable.disabled&&this.droppable.disabled}set plugins(e){this.draggable.plugins=o7(e,sT)}set disabled(e){rJ(()=>{this.droppable.disabled=e,this.draggable.disabled=e})}set data(e){rJ(()=>{this.droppable.data=e,this.draggable.data=e})}set handle(e){this.draggable.handle=e}set id(e){this.droppable.id=e,this.draggable.id=e}get id(){return this.droppable.id}set sensors(e){this.draggable.sensors=e}set modifiers(e){this.draggable.modifiers=e}set collisionPriority(e){this.droppable.collisionPriority=e}set collisionDetector(e){this.droppable.collisionDetector=null!=e?e:ac}set alignment(e){this.draggable.alignment=e}get alignment(){return this.draggable.alignment}set type(e){rJ(()=>{this.droppable.type=e,this.draggable.type=e})}get type(){return this.draggable.type}set accept(e){this.droppable.accept=e}get accept(){return this.droppable.accept}get isDropTarget(){return this.droppable.isDropTarget}get isDragSource(){return this.draggable.isDragSource}get isDragging(){return this.draggable.isDragging}get isDropping(){return this.draggable.isDropping}get status(){return this.draggable.status}refreshShape(){return this.droppable.refreshShape()}accepts(e){return this.droppable.accepts(e)}};rd=[,,,l9(null)],rp=new WeakMap,rh=new WeakMap,rf=new WeakMap,rv=new WeakMap,rg=new WeakMap,sh(rd,4,"index",ru,sF,rp),sh(rd,4,"group",rc,sF,rv),m=rd,sl(sF,(a="metadata",(l=Symbol[a])?l:Symbol.for("Symbol."+a)),m[3]);var s$=class extends lx{constructor(e,t,r){super(e,t),this.sortable=r}get index(){return this.sortable.index}get initialIndex(){return this.sortable.initialIndex}get group(){return this.sortable.group}get initialGroup(){return this.sortable.initialGroup}},sB=class extends ly{constructor(e,t,r){super(e,t),this.sortable=r}get index(){return this.sortable.index}get group(){return this.sortable.group}},sN=Object.defineProperty,sR=Object.defineProperties,sW=Object.getOwnPropertyDescriptors,sH=Object.getOwnPropertySymbols,sq=Object.prototype.hasOwnProperty,sX=Object.prototype.propertyIsEnumerable,sV=(e,t,r)=>t in e?sN(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,sU=(e,t)=>{for(var r in t||(t={}))sq.call(t,r)&&sV(e,r,t[r]);if(sH)for(var r of sH(t))sX.call(t,r)&&sV(e,r,t[r]);return e};function sG(e){let{accept:t,collisionDetector:r,collisionPriority:n,id:o,data:i,element:a,handle:l,index:s,group:c,disabled:u,modifiers:d,sensors:p,target:h,type:f,plugins:v}=e,g=sU(sU({},sD),e.transition),m=lX(t=>new sF(sR(sU({},e),sW({transition:g,register:!1,handle:lI(l),element:lI(a),target:lI(h)})),t)),b=lz(m,sZ);return lC(o,()=>m.id=o),lS(()=>{rJ(()=>{m.group=c,m.index=s})},[m,c,s]),lC(f,()=>m.type=f),lC(t,()=>m.accept=t,void 0,nD),lC(i,()=>i&&(m.data=i)),lC(s,()=>{var e;(null==(e=m.manager)?void 0:e.dragOperation.status.idle)&&(null==g?void 0:g.idle)&&m.refreshShape()},lj),lM(l,e=>m.handle=e),lM(a,e=>m.element=e),lM(h,e=>m.target=e),lC(u,()=>m.disabled=!0===u),lC(p,()=>m.sensors=p),lC(r,()=>m.collisionDetector=r),lC(n,()=>m.collisionPriority=n),lC(v,()=>m.plugins=v,void 0,nD),lC(g,()=>m.transition=g,void 0,nD),lC(d,()=>m.modifiers=d,void 0,nD),lC(e.alignment,()=>m.alignment=e.alignment),{sortable:b,get isDragging(){return b.isDragging},get isDropping(){return b.isDropping},get isDragSource(){return b.isDragSource},get isDropTarget(){return b.isDropTarget},handleRef:(0,rb.useCallback)(e=>{m.handle=null!=e?e:void 0},[m]),ref:(0,rb.useCallback)(e=>{var t,r;(e||null==(t=m.element)||!t.isConnected||(null==(r=m.manager)?void 0:r.dragOperation.status.idle))&&(m.element=null!=e?e:void 0)},[m]),sourceRef:(0,rb.useCallback)(e=>{var t,r;(e||null==(t=m.source)||!t.isConnected||(null==(r=m.manager)?void 0:r.dragOperation.status.idle))&&(m.source=null!=e?e:void 0)},[m]),targetRef:(0,rb.useCallback)(e=>{var t,r;(e||null==(t=m.target)||!t.isConnected||(null==(r=m.manager)?void 0:r.dragOperation.status.idle))&&(m.target=null!=e?e:void 0)},[m])}}function sZ(e,t,r){return"isDragSource"===e&&!r&&!!t}var sY=e.i(68673),sK=e.i(81697);function sJ(e,t,r){let n,o=r.initialDeps??[],i=!0;function a(){let a=e();return(a.length!==o.length||a.some((e,t)=>o[t]!==e))&&(o=a,n=t(...a),(null==r?void 0:r.onChange)&&!(i&&r.skipInitialOnChange)&&r.onChange(n),i=!1),n}return a.updateDeps=e=>{o=e},a}function sQ(e,t){if(void 0!==e)return e;throw Error(`Unexpected undefined${t?`: ${t}`:""}`)}let s0=(e,t)=>1.01>Math.abs(e-t),s1=()=>{if(void 0!==t)return t;if("u"<typeof navigator)return t=!1;if(/iP(hone|od|ad)/.test(navigator.userAgent))return t=!0;let e=navigator.maxTouchPoints;return t="MacIntel"===navigator.platform&&void 0!==e&&e>0},s2={capture:!0,passive:!0};class s4{constructor(e){this.host=e,this._touch=null,this.inMotion=()=>null!==this._touch&&"lateFling"!==this._touch.phase,this.dragging=()=>{var e;return(null==(e=this._touch)?void 0:e.phase)==="down"&&this._touch.moved},this.tail=()=>{var e;return(null==(e=this._touch)?void 0:e.phase)==="tail"?this._touch.moved?"fling":"tap":null},this.onScroll=({isScrolling:e,ownReadBack:t,moved:r,external:n})=>{var o,i,a;return e&&(null==(o=this._touch)?void 0:o.phase)==="tail"?this._openTail(this._touch.moved||!t,!1):(null==(i=this._touch)?void 0:i.phase)==="lateFling"&&(this.host.now()>this._touch.until?this._touch=null:n&&e&&r&&this._openTail(!0,!1)),!t&&!!e&&!!r&&(null==(a=this._touch)?void 0:a.phase)==="down"&&(this._touch.moved=!0,!0)},this.touchStart=()=>{this.end(),this._touch={phase:"down",moved:!1}},this.touchEnd=()=>{var e;let t=(null==(e=this._touch)?void 0:e.phase)==="down"&&this._touch.moved;this.end(),this._openTail(t,t)},this.end=()=>{var e;let t=this.host.getWindow();(null==(e=this._touch)?void 0:e.phase)==="tail"&&null!=t&&t.clearTimeout(this._touch.timerId),this._touch=null},this.listen=e=>{let t=()=>this.touchStart(),r=()=>this.touchEnd();return e.addEventListener("touchstart",t,s2),e.addEventListener("touchend",r,s2),e.addEventListener("touchcancel",r,s2),()=>{e.removeEventListener("touchstart",t,s2),e.removeEventListener("touchend",r,s2),e.removeEventListener("touchcancel",r,s2),this.end()}},this._openTail=(e,t)=>{let r=this.host.getWindow();if(null==r)return;this.end();let n={phase:"tail",moved:e,awaitingFling:t,timerId:r.setTimeout(()=>{this.host.tailStillMoving()?this._openTail(n.moved,n.awaitingFling):(this._touch=n.awaitingFling?{phase:"lateFling",until:this.host.now()+1e3}:null,this.host.onTailClosed())},150)};this._touch=n}}get touch(){return this._touch}}let s3=e=>{let{clientWidth:t,clientHeight:r}=e;return{width:t,height:r}},s5=e=>{let t=new Set;return{schedule:r=>{let n=e.requestAnimationFrame(()=>{t.delete(n),r()});t.add(n)},cancel:()=>{t.forEach(t=>e.cancelAnimationFrame(t)),t.clear()}}},s6=e=>e,s8=e=>{let t=e.overscan*Math.max(e.lanes??1,1),r=Math.max(e.startIndex-t,0),n=Math.min(e.endIndex+t,e.count-1)-r+1,o=Array(n);for(let e=0;e<n;e++)o[e]=r+e;return o},s9=(e,t)=>{let r=e.scrollElement;if(!r)return;let n=e.targetWindow;if(!n)return;let o=e=>{let{width:r,height:n}=e;t({width:Math.round(r),height:Math.round(n)})};if(o(s3(r)),!n.ResizeObserver)return()=>{};let i=s5(n),a=new n.ResizeObserver(()=>{let t=()=>{o(s3(r))};e.options.useAnimationFrameWithResizeObserver?i.schedule(t):t()});return a.observe(r,{box:"content-box"}),()=>{a.unobserve(r),i.cancel()}},s7={passive:!0},ce="u"<typeof window||"onscrollend"in window,ct=(e,t,r)=>{var n,o;let i,a=e.scrollElement;if(!a)return;let l=e.targetWindow;if(!l)return;let s=e.options.useScrollendEvent&&ce,c=0,u=s?null:(n=()=>t(r(a),!1),o=e.options.isScrollingResetDelay,Object.assign(function(...e){l.clearTimeout(i),i=l.setTimeout(()=>n.apply(this,e),o)},{cancel:()=>{l.clearTimeout(i)}})),d=e=>()=>{c=r(a),null==u||u(),t(c,e)},p=d(!0),h=d(!1);return a.addEventListener("scroll",p,s7),s&&a.addEventListener("scrollend",h,s7),()=>{a.removeEventListener("scroll",p),s&&a.removeEventListener("scrollend",h),null==u||u.cancel()}},cr=(e,t)=>ct(e,t,t=>{let{horizontal:r,isRtl:n}=e.options;return r?t.scrollLeft*(n&&-1||1):t.scrollTop}),cn=(e,t,r)=>{if(r.options.useCachedMeasurements){let t=r.indexFromElement(e),n=r.options.getItemKey(t);return r.itemSizeCache.get(n)??r.options.estimateSize(t)}if(null==t?void 0:t.borderBoxSize){let e=t.borderBoxSize[0];if(e)return Math.round(e[r.options.horizontal?"inlineSize":"blockSize"])}if(!t){let t=r.indexFromElement(e),n=r.options.getItemKey(t),o=r.itemSizeCache.get(n);if(void 0!==o)return o}return e[r.options.horizontal?"offsetWidth":"offsetHeight"]},co=(e,{adjustments:t=0,behavior:r},n)=>{var o;let{scrollElement:i,options:a}=n,l=e+t,s=a.horizontal&&a.isRtl&&null!==i&&"ownerDocument"in i;null==(o=null==i?void 0:i.scrollTo)||o.call(i,{[a.horizontal?"left":"top"]:s?-l:l,behavior:r})},ci=(e,t)=>"smooth"===e?t?"smoothLanded":"smooth":"instant",ca=e=>(null==e?void 0:e.phase)==="smooth"||(null==e?void 0:e.phase)==="smoothLanded";class cl{constructor(e){let t,r,o,i,a,l,s;this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this.scrollState=null,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache=new Map,this.elementKeys=new WeakMap,this.itemSizeCacheVersion=0,this.builtMeasurementOptions=null,this.builtItemSizeCacheVersion=-1,this.pendingResizes=[],this.laneAssignments=new Map,this.pendingMin=null,this.prevLanes=void 0,this.lanesChangedFlag=!1,this.lanesSettling=!1,this.initialMeasurementsCacheApplied=!1,this.pendingScrollAnchor=null,this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this._holdOffset=0,this._wheelTimer=null,this._edgeFlushFrame=null,this._reportedOverscroll=!1,this._trailing=0,this._drawnListEnd=1/0,this._iosGesture=new s4({getWindow:()=>this.targetWindow,now:()=>this.now(),tailStillMoving:()=>{let e=this.scrollState;if((null==e?void 0:e.phase)!=="queued"||null!==this.pendingWrite)return!1;let t=this._readElementOffset();return!(null===t||null===this._lastElementOffset||1>Math.abs(t-this._lastElementOffset))&&(this._lastElementOffset=t,e.samples=[...e.samples??[],{t:this.now(),offset:t}],!0)},onTailClosed:()=>{let e=this.scrollState;(null==e?void 0:e.phase)==="queued"&&function(e){let t=e[e.length-1];if(void 0===t)return!1;let r=e.length-2;for(;r>=0&&t.t-e[r].t<40;)r--;if(r<0)return!1;let n=e[r];return Math.abs(t.offset-n.offset)/(t.t-n.t)>=.05}(e.samples??[])&&(this.scrollState=null),this._flushHoldIfReady(!0),this._writeAwaitingCommand(),this._retryClampedAdjustment()}}),this._lastElementOffset=null,this.pendingWrite=null,this._ownWriteAt=null,this._clampedAdjustment=null,this.elementsCache=new Map,this._resizeBatch=null,this._dropQueued=!1,this.now=()=>{var e,t,r;return(null==(r=null==(t=null==(e=this.targetWindow)?void 0:e.performance)?void 0:t.now)?void 0:r.call(t))??Date.now()},this.observer=(t=null,r=null,o=!1,i=!1,a=new Set,l=()=>{if(t)return t;let e=this.targetWindow;if(!e||!e.ResizeObserver)return null;let n=r=s5(e);return t=new e.ResizeObserver(e=>{let t=()=>{let t={sync:!1};this._resizeBatch=t;try{e.forEach(s)}finally{this._resizeBatch=null,t.notify&&(this.notify(t.sync),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment(),this.measureElement(null))}};if(this.options.useAnimationFrameWithResizeObserver)n.schedule(t);else{o=!0;try{t()}finally{o=!1}}})},s=e=>{let t=e.target,r=this.indexFromElement(t);if(!t.isConnected){for(let[e,r]of(this.observer.unobserve(t),this.elementsCache))if(r===t){this.elementsCache.delete(e);break}return}this.isIndexInRange(r)&&this.shouldMeasureDuringScroll(r)&&this.resizeItem(r,this.options.measureElement(t,e,this))},{disconnect:()=>{var e;null==(e=l())||e.disconnect(),null==r||r.cancel(),a.clear(),i=!1,t=null,r=null},observe:e=>{let n=l();if(n){if(!o)return void n.observe(e,{box:"border-box"});a.add(e),i||(i=!0,null==r||r.schedule(()=>{i=!1,a.forEach(e=>{e.isConnected&&(null==t||t.observe(e,{box:"border-box"}))}),a.clear()}))}},unobserve:e=>{var t;a.delete(e),null==(t=l())||t.unobserve(e)},isDelivering:()=>o,asDelivery:e=>{let t=o;o=!0;try{e()}finally{o=t}}}),this.range=null,this.setOptions=e=>{var t;let r={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:s6,rangeExtractor:s8,onChange:()=>{},measureElement:cn,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:"data-index",initialMeasurementsCache:[],lanes:1,anchorTo:"start",followOnAppend:!1,scrollEndThreshold:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,laneAssignmentMode:"estimate",useCachedMeasurements:!1};for(let t in e){let n=e[t];void 0!==n&&(r[t]=n)}let n=this.options,o=null,i=null,a=!1;if(void 0!==n&&n.enabled&&r.enabled&&"end"===r.anchorTo&&null!==this.scrollElement){let e=n.count,l=r.count,s=this.getMeasurements(),c=(null==(t=this._singleLaneMeasurements)?void 0:t.items)??s,u=e=>{var t;return"object"==typeof(t=c[e])?t.key:t},d=e>0?u(0):null,p=e>0?u(e-1):null;if(l!==e||e>0&&l>0&&(r.getItemKey(0)!==d||r.getItemKey(l-1)!==p)){a=!0;let t=e>0?this.getVirtualItemForOffset(this.getScrollOffset())??s[0]:null;t&&(o=[t.key,this.getScrollOffset()-t.start]);let c=!0===r.followOnAppend?"auto":r.followOnAppend||null;c&&l>0&&this.isAtEnd(n.scrollEndThreshold)&&(0===e||r.getItemKey(l-1)!==p)&&(l>e||function(e,t,r,n){if(0===t)return!1;let o=n(0),i=new Set,a=0;for(;a<e;){let e=r(a);if(e===o)break;i.add(e),a++}let l=e-a;if(0===l||l>=t)return!1;for(let e=0;e<l;e++)if(n(e)!==r(a+e))return!1;for(let e=l;e<t;e++)if(i.has(n(e)))return!1;return!0}(e,l,u,r.getItemKey))&&(i=c)}}this.options=r,a&&(this.pendingMin=0,this.itemSizeCacheVersion++);let l=null;if(o&&null!==this.scrollOffset&&!this._awaitingCommandReadBack()){let[e,t]=o,r=this.getMeasurements(),{count:n,getItemKey:a}=this.options,s=0;for(;s<n&&a(s)!==e;)s++;if(s<n){let e=r[s];if(e){let r=Math.max(0,e.start+t);i||r===this.scrollOffset||(l=r-this.scrollOffset,this.scrollOffset=r)}}}i?this.pendingScrollAnchor={kind:"follow",behavior:i}:null!==l&&(this._canWriteScroll()?this.pendingScrollAnchor={kind:"anchor",delta:l}:(this._holdOffset+=l,this._followAnchor(l)))},this.notify=e=>{var t,r;null==(r=(t=this.options).onChange)||r.call(t,this,e)},this.maybeNotify=sJ(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),e=>{this.notify(e)},{key:!1,debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{var e;this.unsubs.filter(Boolean).forEach(e=>e()),this.unsubs=[],this.observer.disconnect(),null!=this.rafId&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null,null==(e=this._momentumStop)||e.restore(),this._momentumStop=null,this.isScrolling=!1,this.scrollDirection=null,this._holdOffset=0,this.targetWindow&&(null!==this._wheelTimer&&this.targetWindow.clearTimeout(this._wheelTimer),null!==this._edgeFlushFrame&&this.targetWindow.cancelAnimationFrame(this._edgeFlushFrame)),this._wheelTimer=null,this._edgeFlushFrame=null,this._reportedOverscroll=!1,this._trailing=0,this._clampedAdjustment=null,this.pendingWrite=null,this._ownWriteAt=null,this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{var e;let t=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==t){if(this.cleanup(),!t)return void this.maybeNotify();this.scrollElement=t,this.scrollElement&&"ownerDocument"in this.scrollElement?this.targetWindow=this.scrollElement.ownerDocument.defaultView:this.targetWindow=(null==(e=this.scrollElement)?void 0:e.window)??null,this.elementsCache.forEach(e=>{this.observer.observe(e)});let r=!1;if(this.unsubs.push(this.options.observeElementRect(this,e=>{this.scrollRect=e,this.maybeNotify(),r&&this.measureElement(null)})),r=!0,this.unsubs.push(this.options.observeElementOffset(this,(e,t)=>{var r,n,o,i;let a=t?this._elementMaxScrollOffset():null;this._readTrailing(a);let l=this._reportedOverscroll;this._reportedOverscroll=e<0||null!==a&&e>a+1;let s=e;this._lastElementOffset=s,e=this._toLayoutOffset(e);let c=this._classifyScrollEvent(e,t,a);if("spurious"===c)return;"readBack"===c?e=this.pendingWrite.target:"clampedReadBack"===c&&(null==(r=this.scrollState)?void 0:r.index)!=null&&e<this.getMaxScrollOffset()-1.5?this.scrollState.lastTargetOffset=e:function({kind:e,offset:t,command:r,target:n}){let o,i,a=()=>o??(o=n());return"spurious"!==e&&"readBack"!==e&&"clampedReadBack"!==e&&(null==r?void 0:r.index)!=null&&"queued"!==r.phase&&"smooth"!==(i=r.phase)&&"smoothFinishing"!==i&&!s0(t,r.lastTargetOffset)&&!s0(t,a())&&("restEcho"!==e||a()===r.lastTargetOffset)&&"clampedEcho"!==e}({kind:c,offset:e,command:this.scrollState,target:()=>this.getScrollStateTarget(this.scrollState)})&&(this.scrollState=null),this.pendingWrite=null,"readBack"===c||"clampedReadBack"===c||"clampedEcho"===c?this._ownWriteAt=e:"restEcho"!==c&&(this._ownWriteAt=null),null!==this._clampedAdjustment&&Math.abs(e-this._clampedAdjustment.maxAtWrite)>=1.5&&(this._clampedAdjustment=null);let u=this.getScrollOffset(),d=this.scrollDirection;this.scrollDirection=t?u===e?this.scrollDirection:u<e?"forward":"backward":null,this.scrollOffset=e,this.isScrolling=t;let p=this.scrollState;if((null==p?void 0:p.phase)==="queued"&&"external"===c&&t)if(l||this._reportedOverscroll)p.samples=[];else{let e=this.now();p.samples=[...(p.samples??[]).filter(t=>e-t.t<=200),{t:e,offset:s}],(null!==d&&this.scrollDirection!==d||function(e){let t=e[e.length-1];if(void 0===t)return!1;let r=e.length-2;for(;r>=0&&t.t-e[r].t<40;)r--;if(r<0)return!1;let n=e[r],o=r-1;for(;o>=0&&n.t-e[o].t<40;)o--;if(o<0)return!1;let i=e[o],a=(t.offset-n.offset)/(t.t-n.t),l=(n.offset-i.offset)/(n.t-i.t);return a*l>=0&&Math.abs(a)>=2*Math.abs(l)&&Math.abs(a)-Math.abs(l)>=.8}(p.samples))&&(this.scrollState=null)}this._iosGesture.onScroll({isScrolling:t,ownReadBack:"readBack"===c,moved:e!==u,external:"external"===c&&(null==(n=this.scrollState)?void 0:n.phase)!=="smooth"&&(null==(o=this.scrollState)?void 0:o.phase)!=="smoothFinishing"})&&(null==(i=this.scrollState)?void 0:i.phase)==="queued"&&(this.scrollState=null),this._flushHoldIfReady(!0),this._flushHoldAtTop(),this.scrollState&&this.scheduleScrollReconcile(),this.maybeNotify()})),"addEventListener"in this.scrollElement){let e=this.scrollElement;if(this.unsubs.push(this._iosGesture.listen(e)),(()=>{if(void 0!==n)return n;if("u"<typeof navigator)return n=!1;let e=navigator.userAgent;return n=/AppleWebKit/.test(e)&&!/Chrome|Chromium|Android|jsdom|HappyDOM/.test(e)})()){let t=()=>{let e=this.targetWindow;null!==e&&(null!==this._wheelTimer&&e.clearTimeout(this._wheelTimer),this._wheelTimer=e.setTimeout(()=>{this._wheelTimer=null,this._flushHoldIfReady(!0),this._retryClampedAdjustment()},150),this._flushHoldAtTop())};e.addEventListener("wheel",t,s7),this.unsubs.push(()=>e.removeEventListener("wheel",t))}}this._scrollToOffset(this.getScrollOffset()),this._readTrailing(this._elementMaxScrollOffset()),this.maybeNotify()}this._noteClampMax();let r=this.pendingScrollAnchor;this.pendingScrollAnchor=null,r&&this.scrollElement&&this.options.enabled&&("anchor"===r.kind?this._canWriteScroll()?ca(this.scrollState)&&!this._landedBeforeAnchor(this.scrollState,r.delta)||(this._followAnchor(r.delta),this._scrollToOffset(this.getScrollOffset())):(this._holdOffset+=r.delta,this._followAnchor(r.delta),this.notify(!1)):this.scrollToEnd({behavior:r.behavior})),this._flushHoldIfReady(!1),this._retryClampedAdjustment()},this._classifyScrollEvent=(e,t,r)=>{var n;return function({offset:e,isScrolling:t,elementMax:r,holdOffset:n,scrollOffset:o,pendingWrite:i,clampedMaxAtWrite:a,ownWriteAt:l}){var s;return t&&null===i&&e===o?"spurious":null!==i&&1.5>Math.abs(e-i.target)?"readBack":null!==i&&!i.smooth&&null!==r&&i.target>r+n+.5&&1.5>Math.abs(e-(r+n))||null!==i&&!i.smooth&&(null==(s=i.lowMaxes)?void 0:s.some(t=>1.5>Math.abs(e-t)))?"clampedReadBack":null!==a&&1.5>Math.abs(e-a)?"clampedEcho":!t&&null!==l&&1.5>Math.abs(e-l)?"restEcho":"external"}({offset:e,isScrolling:t,elementMax:r,holdOffset:this._holdOffset,scrollOffset:this.scrollOffset,pendingWrite:this.pendingWrite,clampedMaxAtWrite:(null==(n=this._clampedAdjustment)?void 0:n.maxAtWrite)??null,ownWriteAt:this._ownWriteAt})},this._retryClampedAdjustment=()=>{if(null===this._clampedAdjustment||!this.scrollElement||!this.options.enabled||!this._canWriteScroll())return;let{target:e,maxAtWrite:t}=this._clampedAdjustment,r=this.getMaxScrollOffset();r>t+.5&&(this._clampedAdjustment=e>r+.5?{target:e,maxAtWrite:r}:null,this._scrollToOffset(e))},this._writeAwaitingCommand=()=>{let e=this.scrollState;if(null===e||"queued"!==e.phase)return;let{behavior:t}=e;this.getMeasurements();let r=this.getScrollStateTarget(e);e.lastTargetOffset=r,this._clampedAdjustment=null,e.phase=ci(t,null!=e.index&&s0(r,this.getScrollOffset())),this._scrollToOffset(r,{behavior:t}),this.scheduleScrollReconcile()},this._readElementOffset=()=>{let e=this.scrollElement;if(null==e)return null;let{horizontal:t,isRtl:r}=this.options;return"number"==typeof e.scrollTop?t?e.scrollLeft*(r&&-1||1):e.scrollTop:"number"==typeof e.scrollY?t?e.scrollX:e.scrollY:null},this._canWriteScroll=()=>!(s1()&&this._iosGesture.inMotion())&&!this._reportedOverscroll&&null===this._wheelTimer,this._holdAtTop=()=>{if(0===this._holdOffset)return!1;let e=this._readElementOffset();return null!==e&&Math.min(e,e+this._holdOffset)<this.options.scrollMargin+1},this._flushHoldAtTop=()=>{let e=this.targetWindow;null!==e&&null!==this._wheelTimer&&null===this._edgeFlushFrame&&this._holdAtTop()&&(this._edgeFlushFrame=e.requestAnimationFrame(()=>{this._edgeFlushFrame=e.requestAnimationFrame(()=>{this._edgeFlushFrame=null,null!==this._wheelTimer&&this._holdAtTop()&&(e.clearTimeout(this._wheelTimer),this._wheelTimer=null,this._flushHoldIfReady(!0),this._retryClampedAdjustment())})}))},this._flushHoldIfReady=e=>{var t;if(0===this._holdOffset||!this.scrollElement||!this.options.enabled||!this._canWriteScroll()||(null==(t=this.scrollState)?void 0:t.phase)==="smooth")return;this._holdOffset=0,null!==this.scrollOffset&&this.scrollOffset<0&&(this.scrollOffset=0),this.notify(e);let r=this.getCommandWrittenOffset()??this.getScrollOffset();this._clampedAdjustment=this._clampedBy(r),this._scrollToOffset(r)},this.rafId=null,this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?"width":"height"]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??("function"==typeof this.options.initialOffset?this.options.initialOffset(this):this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getMeasurementOptions=sJ(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled,this.options.lanes,this.options.laneAssignmentMode,this.options.gap],(e,t,r,n,o,i,a,l)=>(void 0!==this.prevLanes&&this.prevLanes!==i&&(this.lanesChangedFlag=!0),this.prevLanes=i,this.pendingMin=null,{count:e,paddingStart:t,scrollMargin:r,getItemKey:n,enabled:o,lanes:i,laneAssignmentMode:a,gap:l}),{key:!1}),this.isIndexInRange=e=>e>=0&&e<this.options.count,this.getMeasurements=sJ(()=>[this.getMeasurementOptions(),this.itemSizeCacheVersion],(e,t)=>{var r,n;let{count:o,paddingStart:i,scrollMargin:a,getItemKey:l,enabled:s,lanes:c,laneAssignmentMode:u,gap:d}=e;this.builtMeasurementOptions=e,this.builtItemSizeCacheVersion=t,this.pendingResizes=[];let p=this.itemSizeCache;if(!s)return this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.initialMeasurementsCacheApplied=!1,[];if(this.laneAssignments.size>o)for(let e of this.laneAssignments.keys())e>=o&&this.laneAssignments.delete(e);this.lanesChangedFlag&&(this.lanesChangedFlag=!1,this.lanesSettling=!0,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.pendingMin=null),this.initialMeasurementsCacheApplied||0!==this.measurementsCache.length||this.lanesSettling||(this.initialMeasurementsCacheApplied=!0,this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(e=>{this.itemSizeCache.set(e.key,e.size)}));let h=this.lanesSettling?0:this.pendingMin??0;if(this.pendingMin=null,this.lanesSettling&&this.measurementsCache.length===o&&(this.lanesSettling=!1),1===c){let e,t,s=2*o,c=null==(r=this._singleLaneMeasurements)?void 0:r.flat;if(!c||c.length<s){let e=new Float64Array(s);c&&h>0&&e.set(c.subarray(0,2*h)),c=e}let u=0===h?Array(o):this._singleLaneMeasurements.items.slice();if(0===h)e=i+a;else{let t=h-1;e=c[2*t]+c[2*t+1]+d}for(let t=h;t<o;t++){let r=l(t);u[t]=r;let n=p.get(r),o="number"==typeof n?n:this.options.estimateSize(t);c[2*t]=e,c[2*t+1]=o,e+=o+d}this._singleLaneMeasurements={flat:c,items:u};let f=(n=c,t=u.length,new Proxy(u,{get(e,r,o){if("string"==typeof r){let o=r.charCodeAt(0);if(o>=48&&o<=57){let o=+r;if(Number.isInteger(o)&&o>=0&&o<t){let t=e[o];if("object"!=typeof t){let r=n[2*o];t=e[o]={index:o,key:t,start:r,size:n[2*o+1],end:r+n[2*o+1],lane:0}}return t}}if("length"===r)return t}return Reflect.get(e,r,o)}}));return this.measurementsCache=f,f}let f=this.measurementsCache.slice(0,h),v=Array(c).fill(void 0),g=new Float64Array(c),m=0;for(let e=0;e<h;e++){let t=f[e];t&&(void 0===v[t.lane]&&m++,v[t.lane]=e,g[t.lane]=t.end)}for(let e=h;e<o;e++){let t,r,n=l(e),o=this.laneAssignments.get(e),s="estimate"===u||p.has(n);if(void 0!==o&&this.options.lanes>1){let e=v[t=o],n=void 0!==e?f[e]:void 0;r=n?n.end+d:i+a}else if(m===c){let n=0,o=g[0],i=v[0];for(let e=1;e<c;e++){let t=g[e];(t<o||t===o&&v[e]<i)&&(n=e,o=t,i=v[e])}t=n,r=o+d,s&&this.laneAssignments.set(e,t)}else t=e%this.options.lanes,r=i+a,s&&this.laneAssignments.set(e,t);let h=p.get(n),b="number"==typeof h?h:this.options.estimateSize(e),_=r+b;f[e]={index:e,start:r,size:b,end:_,key:n,lane:t},void 0===v[t]&&m++,v[t]=e,g[t]=_}return this.measurementsCache=f,f},{key:!1,debug:()=>this.options.debug}),this.calculateRange=sJ(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes,this._getLayoutTotalSize()+this.options.scrollMargin,this._trailing],(e,t,r,n,o,i)=>{if(0===e.length||0===t)return this.range=null,null;let a=Math.max(o+i-t,0);return this.range=function(e,t,r,n,o){let i=e.length-1;if(e.length<=n)return{startIndex:0,endIndex:i};if(1===n&&null!==o){let e=function(e,t,r){let n=0;for(;n<=t;){let o=(n+t)/2|0,i=e[2*o];if(i<r)n=o+1;else{if(!(i>r))return o;t=o-1}}return n>0?n-1:0}(o,i,r),n=e,a=r+t;for(;n<i&&o[2*n]+o[2*n+1]<a;)n++;return{startIndex:e,endIndex:n}}let a=cs(0,i,t=>e[t].start,r),l=a;if(1===n)for(;l<i&&e[l].end<r+t;)l++;else if(n>1){let o=Array(n).fill(0);for(;l<i&&o.some(e=>e<r+t);){let t=e[l];o[t.lane]=t.end,l++}let s=Array(n).fill(r+t);for(;a>=0&&s.some(e=>e>=r);){let t=e[a];s[t.lane]=t.start,a--}a=Math.max(0,a-a%n),l=Math.min(i,l+(n-1-l%n))}return{startIndex:a,endIndex:l}}(e,t,Math.min(r,a),n,1===n&&null!==this._singleLaneMeasurements?this._singleLaneMeasurements.flat:null),this.range},{key:!1,debug:()=>this.options.debug}),this.getVirtualIndexes=sJ(()=>{let e=null,t=null,r=this.calculateRange();return r&&(e=r.startIndex,t=r.endIndex),this.maybeNotify.updateDeps([this.isScrolling,e,t]),[this.options.rangeExtractor,this.options.overscan,this.options.count,e,t,this.options.lanes]},(e,t,r,n,o,i)=>null===n||null===o?[]:e({startIndex:n,endIndex:o,overscan:t,count:r,lanes:i}),{key:!1,debug:()=>this.options.debug}),this.indexFromElement=e=>{let t=this.options.indexAttribute,r=e.getAttribute(t);return r?parseInt(r,10):(console.warn(`Missing attribute name '${t}={index}' on measured element.`),-1)},this.shouldMeasureDuringScroll=e=>{var t;if(!ca(this.scrollState))return!0;let r=this.scrollState.index??(null==(t=this.getVirtualItemForOffset(this.scrollState.lastTargetOffset))?void 0:t.index);if(void 0!==r&&this.range){let t=Math.max(this.options.overscan,Math.ceil((this.range.endIndex-this.range.startIndex)/2)),n=Math.max(0,r-t),o=Math.min(this.options.count-1,r+t);return e>=n&&e<=o}return!0},this.dropDisconnected=()=>{this.elementsCache.forEach((e,t)=>{e.isConnected||(this.observer.unobserve(e),this.elementsCache.delete(t))})},this.measureElement=e=>{if(!e){this.dropDisconnected(),this._dropQueued||(this._dropQueued=!0,queueMicrotask(()=>{this._dropQueued=!1,this.dropDisconnected()}));return}if(!e.isConnected&&!e.getAttribute(this.options.indexAttribute)){let t=this.observer.isDelivering();queueMicrotask(()=>{e.getAttribute(this.options.indexAttribute)?t?this.observer.asDelivery(()=>this.measureElement(e)):this.measureElement(e):this.indexFromElement(e)});return}let t=this.indexFromElement(e);if(!this.isIndexInRange(t))return;let r=this.options.getItemKey(t),n=this.elementsCache.get(r);if(n!==e){n&&this.observer.unobserve(n);let t=this.elementKeys.get(e);void 0!==t&&this.elementsCache.get(t)===e&&(this.elementsCache.delete(t),this.observer.unobserve(e)),this.observer.observe(e),this.elementsCache.set(r,e),this.elementKeys.set(e,r)}e.isConnected&&(!this.isScrolling||this.scrollState)&&this.shouldMeasureDuringScroll(t)&&this.resizeItem(t,this.options.measureElement(e,void 0,this))},this.onlyPendingResizesSinceBuild=()=>this.itemSizeCacheVersion===this.builtItemSizeCacheVersion+this.pendingResizes.length,this.canShiftFromPendingResizes=()=>1===this.options.lanes&&null!==this._singleLaneMeasurements&&void 0===this.shouldAdjustScrollPositionOnItemSizeChange&&!this.lanesChangedFlag&&!this.lanesSettling&&this.getMeasurementOptions()===this.builtMeasurementOptions&&this.onlyPendingResizesSinceBuild(),this.resizeItem=(e,t)=>{var r,n,o;let i,a,l;if(!this.isIndexInRange(e))return;this.getMeasurementOptions()===this.builtMeasurementOptions&&this.onlyPendingResizesSinceBuild()||this.getMeasurements();let s=0;if(null==(r=this._resizeBatch)?void 0:r.sync)if(this.canShiftFromPendingResizes())for(let t of this.pendingResizes)t.index<e&&(s+=t.delta);else this.getMeasurements();let c=null==(n=this._singleLaneMeasurements)?void 0:n.flat;if(1===this.options.lanes&&null!=c)l=this.options.getItemKey(e),a=c[2*e]+s,i=c[2*e+1];else{let t=this.measurementsCache[e];if(!t)return;l=t.key,a=t.start,i=t.size}let u=this.itemSizeCache.get(l)??i,d=t-u;if(0!==d){let r="end"===this.options.anchorTo&&!ca(this.scrollState)&&this.getVirtualDistanceFromEnd()<=this.options.scrollEndThreshold,n=r?this._getLayoutTotalSize():0,s=this.getScrollOffset(),c=this.itemSizeCache.has(l)?a+u<=s&&"backward"!==this.scrollDirection:a<s,p=!ca(this.scrollState)&&(void 0!==this.shouldAdjustScrollPositionOnItemSizeChange?this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e]??{index:e,key:l,start:a,size:i,end:a+i,lane:0},d,this):c);(null===this.pendingMin||e<this.pendingMin)&&(this.pendingMin=e),this.itemSizeCache.set(l,t),this.itemSizeCacheVersion++,this.pendingResizes.push({index:e,delta:d});let h=!1;if(!this._awaitingCommandReadBack()&&(r?h=this.applyScrollAdjustment(this._getLayoutTotalSize()-n):p&&(h=this.applyScrollAdjustment(d))),this._resizeBatch){this._resizeBatch.notify=!0,(o=this._resizeBatch).sync||(o.sync=h);return}this.notify(h),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment()}else if(this.options.lanes>1&&!this.options.useCachedMeasurements&&!this.laneAssignments.has(e)){let t=this.getMeasurements()[e];t&&this.laneAssignments.set(e,t.lane)}},this.getVirtualItems=sJ(()=>[this.getVirtualIndexes(),this.getMeasurements(),this._holdOffset],(e,t,r)=>{let n=[];for(let o=0,i=e.length;o<i;o++){let i=t[e[o]];n.push(0===r?i:{...i,start:i.start-r,end:i.end-r})}return n},{key:!1,debug:()=>this.options.debug}),this.getVirtualItemForOffset=e=>{var t;let r=this.getMeasurements();if(0===r.length)return;let n=null==(t=this._singleLaneMeasurements)?void 0:t.flat,o=1===this.options.lanes&&null!=n,i=cs(0,r.length-1,o?e=>n[2*e]:e=>sQ(r[e]).start,e);return sQ(r[i])},this._noteClampMax=()=>{if(!this._awaitingCommandReadBack())return;let e=this._elementMaxScrollOffset();if(null===e)return;let t=this.pendingWrite,r=Math.max(e,0)+this._holdOffset;if(r>=t.target)return;let n=t.lowMaxes??(t.lowMaxes=[]);n[n.length-1]!==r&&n.push(r)},this.getMaxScrollOffset=()=>(this._elementMaxScrollOffset()??0)+this._holdOffset,this._toLayoutOffset=e=>{var t;let r=e+this._holdOffset;return(null==(t=this.pendingScrollAnchor)?void 0:t.kind)==="anchor"&&(r+=this.pendingScrollAnchor.delta),r},this._readTrailing=e=>{if(null===e)return;let t=e+this.getSize()-this._drawnListEnd;this._trailing=t>0?t:0},this._elementMaxScrollOffset=()=>{let e=this.scrollElement;if(null===e)return null;if("scrollHeight"in e)return this.options.horizontal?e.scrollWidth-e.clientWidth:e.scrollHeight-e.clientHeight;if("document"in e){let t=e.document.documentElement;return this.options.horizontal?t.scrollWidth-e.innerWidth:t.scrollHeight-e.innerHeight}return null},this._momentumStop=null,this._stopMomentum=e=>{let t=this.scrollElement,r=this.targetWindow;if(null===t||null===r)return;let n="document"in t?t.document.scrollingElement:t;if(!(null==n?void 0:n.style))return;if(this._momentumStop){this._momentumStop.done=e;return}let{style:o}=n,i=this.options.horizontal?"overflow-x":"overflow-y",a=o.getPropertyValue(i),l=o.getPropertyPriority(i),s=()=>this.options.horizontal?n.clientHeight:n.clientWidth,c=s();if(o.setProperty(i,"hidden","important"),s()!==c)return void o.setProperty(i,a,l);let u={restore:()=>"hidden"===o.getPropertyValue(i)&&"important"===o.getPropertyPriority(i)&&(o.setProperty(i,a,l),!0),done:e};this._momentumStop=u,r.requestAnimationFrame(()=>r.requestAnimationFrame(()=>{this._momentumStop===u&&(this._momentumStop=null,u.restore()&&u.done())}))},this._clampedBy=e=>{let t=this._elementMaxScrollOffset();if(null===t)return null;let r=t+this._holdOffset;return e>r+.5?{target:e,maxAtWrite:r}:null},this.getVirtualDistanceFromEnd=()=>Math.max(this._getLayoutTotalSize()+this.options.scrollMargin-this.getSize()-this.getScrollOffset(),0),this.getDistanceFromEnd=()=>Math.max(this.getMaxScrollOffset()-this.getScrollOffset(),0),this.isAtEnd=(e=this.options.scrollEndThreshold)=>this.getDistanceFromEnd()<=e,this.getOffsetForAlignment=(e,t,r=0)=>{if(!this.scrollElement)return 0;let n=this.getSize(),o=this.getScrollOffset();return"auto"===t&&(t=e>=o+n?"end":"start"),"center"===t?e+=(r-n)/2:"end"===t&&(e-=n),Math.max(Math.min(this.getMaxScrollOffset(),e),0)},this.getOffsetForIndex=(e,t="auto")=>{e=Math.max(0,Math.min(e,this.options.count-1));let r=this.getSize(),n=this.getScrollOffset(),o=this.getMeasurements()[e];if(!o)return;if("auto"===t)if(o.end>=n+r-this.options.scrollPaddingEnd)t="end";else{if(!(o.start<=n+this.options.scrollPaddingStart))return[n,t];t="start"}if("end"===t&&e===this.options.count-1){let e=this.getMaxScrollOffset();return[Math.max(Math.min(e-this.options.paddingEnd+this.options.scrollPaddingEnd,e),0),t]}let i="end"===t?o.end+this.options.scrollPaddingEnd:o.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(i,t,o.size),t]},this.scrollToOffset=(e,{align:t="start",behavior:r="auto"}={})=>{this._startScroll({index:null,align:t},this.getOffsetForAlignment(e,t),r,"absolute")},this.scrollToIndex=(e,{align:t="auto",behavior:r="auto"}={})=>{e=Math.max(0,Math.min(e,this.options.count-1));let n=this.getOffsetForIndex(e,t);if(!n)return;let[o,i]=n;this._startScroll({index:e,align:i},o,r,"absolute")},this.scrollBy=(e,{behavior:t="auto"}={})=>{let r=this.getOffsetForAlignment((this.getCommandWrittenOffset()??this.getScrollOffset())+e,"start");this._startScroll({index:null,align:"start"},r,t,"relative")},this.scrollToEnd=({behavior:e="auto"}={})=>{this.options.count>0?this._startScroll({index:this.options.count-1,align:"end",toEnd:!0},Math.max(this.getMaxScrollOffset(),0),e,"absolute"):this.scrollToOffset(Math.max(this.getTotalSize()-this.getSize(),0),{behavior:e})},this.cancelScroll=()=>{null!=this.rafId&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null},this.getTotalSize=()=>{let e=Math.max(this._getLayoutTotalSize()-this._holdOffset,0);return this._drawnListEnd=e+this.options.scrollMargin,e},this._getLayoutTotalSize=()=>{var e,t;let r,n=this.getMeasurements();if(0===n.length)r=this.options.scrollMargin+this.options.paddingStart;else if(1===this.options.lanes){let o=n.length-1,i=null==(e=this._singleLaneMeasurements)?void 0:e.flat;r=null!=i?i[2*o]+i[2*o+1]:(null==(t=n[o])?void 0:t.end)??0}else{let e=Array(this.options.lanes).fill(null),t=n.length-1;for(;t>=0&&e.some(e=>null===e);){let r=n[t];null===e[r.lane]&&(e[r.lane]=r.end),t--}r=Math.max(...e.filter(e=>null!==e))}return Math.max(r-this.options.scrollMargin+this.options.paddingEnd,0)},this.takeSnapshot=()=>{let e=[];if(0===this.itemSizeCache.size)return e;for(let t of this.getMeasurements())t&&this.itemSizeCache.has(t.key)&&e.push({index:t.index,key:t.key,start:t.start,size:t.size,end:t.end,lane:t.lane});return e},this._scrollToOffset=(e,{adjustments:t,behavior:r}={})=>{let n={target:e+(t??0),smooth:"smooth"===r};return this.pendingWrite=n,this.options.scrollToFn(e-this._holdOffset,{behavior:r,adjustments:t},this),n},this.getCommandWrittenOffset=()=>null===this.scrollState||null===this.pendingWrite||this.pendingWrite.smooth?null:this.pendingWrite.target,this._awaitingCommandReadBack=()=>{let e=this.getCommandWrittenOffset();return!(s1()&&this._iosGesture.dragging())&&null!==e&&!s0(e,this.getScrollOffset())},this._followOffsetTarget=e=>{null!==this.scrollState&&null==this.scrollState.index&&(this.scrollState.lastTargetOffset+=e)},this._landedBeforeAnchor=(e,t)=>"queued"!==e.phase&&(e.stableFrames>0||s0(this.getScrollOffset()-t,e.lastTargetOffset)),this._followAnchor=e=>{this._followOffsetTarget(e);let t=this.scrollState;(null==t?void 0:t.index)!=null&&!t.toEnd&&this._landedBeforeAnchor(t,e)&&(this.scrollState=null)},this.measure=()=>{this.pendingMin=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.itemSizeCacheVersion++,this.notify(!1)},this.setOptions(e)}get scrollAdjustments(){return 0}applyScrollAdjustment(e,t){if(0===e)return!1;if(this._followOffsetTarget(e),!this._canWriteScroll())return this._holdOffset+=e,null!==this.scrollOffset&&(this.scrollOffset+=e),!0;{let r=this.getScrollOffset();this._clampedAdjustment=this._clampedBy(r+e);let n=this._scrollToOffset(r,{adjustments:e,behavior:t});return null!==this.scrollOffset&&(this.pendingWrite===n&&(this.scrollOffset+=e),this.scrollOffset<0&&(this.scrollOffset=0)),!0}}scheduleScrollReconcile(){if(!this.targetWindow){this.scrollState=null;return}null==this.rafId&&(this.rafId=this.targetWindow.requestAnimationFrame(()=>{this.rafId=null,this.reconcileScroll()}))}getScrollStateTarget(e){let t=e.toEnd?[Math.max(this.getMaxScrollOffset(),0)]:null!=e.index?this.getOffsetForIndex(e.index,e.align):void 0;return t?t[0]:e.lastTargetOffset}reconcileScroll(){if(!this.scrollState||!this.scrollElement)return;if(this.now()-this.scrollState.startedAt>5e3){this.scrollState=null;return}if("queued"===this.scrollState.phase)return void this.scheduleScrollReconcile();this.getMeasurements();let e=this.getScrollStateTarget(this.scrollState),t=null==this.scrollState.index?1:this.options.useAnimationFrameWithResizeObserver?3:2,r=e!==this.scrollState.lastTargetOffset;if(!r&&s0(e,this.getScrollOffset())){if("smooth"===this.scrollState.phase?this.scrollState.phase="smoothLanded":"smoothFinishing"===this.scrollState.phase&&(this.scrollState.phase="instant"),this.scrollState.stableFrames++,this.scrollState.stableFrames>=t){this.getScrollOffset()!==e&&this._scrollToOffset(e,{behavior:"auto"}),this.scrollState=null;return}}else if(this.scrollState.stableFrames=0,r){let t=this.getSize()||600,r=Math.abs(e-this.getScrollOffset()),n=ca(this.scrollState)&&r>t;this.scrollState.lastTargetOffset=e,n?this.scrollState.phase="smooth":"smooth"===this.scrollState.phase?this.scrollState.phase="smoothFinishing":"smoothLanded"===this.scrollState.phase&&(this.scrollState.phase="instant"),this._scrollToOffset(e,{behavior:n?"smooth":"auto"})}this.scheduleScrollReconcile()}_startScroll(e,t,n,o){null!==this._wheelTimer&&this.targetWindow&&(this.targetWindow.clearTimeout(this._wheelTimer),this._wheelTimer=null,this.scrollState=null,this._flushHoldIfReady(!0)),this.pendingScrollAnchor=null,this._clampedAdjustment=null;let i=this._iosGesture.tail();if("absolute"===o&&null!==i){if("fling"===i&&(!s1()||(void 0!==r?r:r=s1()&&"u">typeof CSS&&"function"==typeof CSS.supports&&CSS.supports("overflow-anchor: auto")))){this._stopMomentum(()=>{let e=this.scrollState;(null==e?void 0:e.phase)!=="queued"||"fling"!==this._iosGesture.tail()||this._reportedOverscroll||(this._iosGesture.end(),this._flushHoldIfReady(!0),this._writeAwaitingCommand())}),this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,phase:"queued",behavior:n,samples:[]},this.scheduleScrollReconcile();return}this._iosGesture.end()}t<this._holdOffset&&this._canWriteScroll()&&(this.scrollState=null,this._flushHoldIfReady(!0),this._clampedAdjustment=null,t=Math.min(t,Math.max(this.getMaxScrollOffset(),0))),this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,behavior:n,phase:ci(n,null!=e.index&&s0(t,this.getScrollOffset()))},this._scrollToOffset(t,{behavior:n}),this.scheduleScrollReconcile()}}let cs=(e,t,r,n)=>{for(;e<=t;){let o=(e+t)/2|0,i=r(o);if(i<n)e=o+1;else{if(!(i>n))return o;t=o-1}}return e>0?e-1:0},cc="u">typeof document?rb.useLayoutEffect:rb.useEffect;function cu(e){return function({useFlushSync:e=!0,directDomUpdates:t=!1,directDomUpdatesMode:r="transform",...n}){let[,o]=rb.useReducer(e=>e+1,0),i=rb.useRef(o).current,a=rb.useRef({enabled:t,mode:r,container:null,lastSize:null,lastPositions:new WeakMap,prevRange:null});a.current.enabled=t,a.current.mode=r;let l=rb.useRef(!1),s=e=>{let t=a.current;if(!t.enabled||!t.container)return;let r=e.getTotalSize();if(r!==t.lastSize){t.lastSize=r;let n=e.options.horizontal?"width":"height";t.container.style[n]=`${r}px`}},c=(e,t,r)=>{let n=a.current,o=!!e.options.horizontal,i=t.start-e.options.scrollMargin;n.lastPositions.get(r)!==i&&(n.lastPositions.set(r,i),"transform"===n.mode?r.style.transform=o?`translate3d(${i}px, 0, 0)`:`translate3d(0, ${i}px, 0)`:r.style[o?"left":"top"]=`${i}px`)},u=e=>{let t=a.current;if(t.enabled&&t.container)for(let t of(s(e),e.getVirtualItems())){let r=e.elementsCache.get(t.key);r&&c(e,t,r)}},d={...n,onChange:(t,r)=>{var o;let s=a.current,c=!0;if(s.enabled){u(t);let e=t.range,r=s.prevRange;(c=!r||r.isScrolling!==t.isScrolling||r.startIndex!==(null==e?void 0:e.startIndex)||r.endIndex!==(null==e?void 0:e.endIndex))&&(s.prevRange=e?{startIndex:e.startIndex,endIndex:e.endIndex,isScrolling:t.isScrolling}:null)}c&&(e&&r&&!l.current?(0,lw.flushSync)(i):i()),null==(o=n.onChange)||o.call(n,t,r)}},[p]=rb.useState(()=>{let e=new cl(d),t=e.measureElement;return e.measureElement=r=>{l.current=!0;try{t(r)}finally{l.current=!1}let n=a.current;if(null!==r&&n.enabled&&n.container){let t=e.measurementsCache[e.indexFromElement(r)];t&&c(e,t,r)}},Object.assign(e,{containerRef:t=>{let r=a.current;r.container=t,r.lastSize=null,null!==t&&u(e)}})});return p.setOptions(d),cc(()=>p._didMount(),[]),cc(()=>(s(p),p._willUpdate())),cc(()=>{u(p)}),p}({observeElementRect:s9,observeElementOffset:cr,scrollToFn:co,...e})}var cd=e.i(68971);(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var cp=e=>Array.isArray(e)?[...e]:(e=>{if("object"!=typeof e||null===e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||null===t})(e)?(0,rH.X)({},e):{};function ch(e,t,r){let n=t.split("."),o=(0,rH.X)({},e),i=o;for(let e=0;e<n.length;e++){let[t,o]=n[e].replace("]","").split("["),a=e===n.length-1;if(void 0!==o){i[t]=Array.isArray(i[t])?[...i[t]]:[];let e=Number(o);if(a){i[t][e]=r;continue}i[t][e]=cp(i[t][e]),i=i[t][e];continue}if(a){i[t]=r;continue}i[t]=cp(i[t]),i=i[t]}return o}(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var cf=/^(data-.*)$/,cv=(0,ry.f)("Button",{Button:"_Button_oe4qj_1","Button--medium":"_Button--medium_oe4qj_34","Button--large":"_Button--large_oe4qj_62","Button-icon":"_Button-icon_oe4qj_89","Button--primary":"_Button--primary_oe4qj_93","Button--disabled":"_Button--disabled_oe4qj_123","Button--secondary":"_Button--secondary_oe4qj_135","Button--flush":"_Button--flush_oe4qj_171","Button--fullWidth":"_Button--fullWidth_oe4qj_179","Button-spinner":"_Button-spinner_oe4qj_184"}),cg=e=>{var{children:t,href:r,onClick:n,variant:o="primary",type:i,disabled:a,tabIndex:l,newTab:s,fullWidth:c,icon:u,size:d="medium",loading:p=!1}=e,h=(0,rH.H)(e,["children","href","onClick","variant","type","disabled","tabIndex","newTab","fullWidth","icon","size","loading"]);let[f,v]=(0,rb.useState)(p);(0,rb.useEffect)(()=>v(p),[p]);let g=(e=>{let t={};for(let r in e)Object.prototype.hasOwnProperty.call(e,r)&&cf.test(r)&&(t[r]=e[r]);return t})(h);return(0,rq.jsxs)(r?"a":i?"button":"span",(0,rH.s)((0,rH.X)({className:cv({primary:"primary"===o,secondary:"secondary"===o,disabled:a,fullWidth:c,[d]:!0}),onClick:e=>{n&&(v(!0),Promise.resolve(n(e)).then(()=>{v(!1)}))},type:i,disabled:a||f,tabIndex:l,target:s?"_blank":void 0,rel:s?"noreferrer":void 0,href:r},g),{children:[u&&(0,rq.jsx)("div",{className:cv("icon"),children:u}),t,f&&(0,rq.jsx)("div",{className:cv("spinner"),children:(0,rq.jsx)(rR.cD,{size:14})})]}))};(0,rH.$)(),(0,rH.$)();var cm={InputWrapper:"_InputWrapper_1e4q5_2","Input-label":"_Input-label_1e4q5_21","Input-labelIcon":"_Input-labelIcon_1e4q5_33","Input-disabledIcon":"_Input-disabledIcon_1e4q5_40","Input-labelEndIcon":"_Input-labelEndIcon_1e4q5_45","Input-input":"_Input-input_1e4q5_56","Input-select":"_Input-select_1e4q5_88","Input-selectIcon":"_Input-selectIcon_1e4q5_98",Input:"_Input_1e4q5_2","Input--readOnly":"_Input--readOnly_1e4q5_138","Input-radioGroupItems":"_Input-radioGroupItems_1e4q5_177","Input-radio":"_Input-radio_1e4q5_177","Input-radioInner":"_Input-radioInner_1e4q5_206","Input-radioInput":"_Input-radioInput_1e4q5_288","Input-checkboxGroupItems":"_Input-checkboxGroupItems_1e4q5_318","Input-checkbox":"_Input-checkbox_1e4q5_318","Input-checkboxInput":"_Input-checkboxInput_1e4q5_338"},cb=(0,ry.f)("Input",cm),c_=({children:e,icon:t,endIcon:r,label:n,el:o="label",readOnly:i,className:a})=>{let l=(0,rR.mP)("field-readonly");return(0,rq.jsxs)(o,{className:a,children:[(0,rq.jsxs)("div",{className:cb("label"),children:[t?(0,rq.jsx)("div",{className:cb("labelIcon"),children:t}):(0,rq.jsx)(rq.Fragment,{}),n,i&&(0,rq.jsx)("div",{className:cb("disabledIcon"),title:l,children:(0,rq.jsx)(rR.uM,{size:"12"})}),r?(0,rq.jsx)("div",{className:cb("labelEndIcon"),children:r}):(0,rq.jsx)(rq.Fragment,{})]}),e]})},ck=({children:e,icon:t,endIcon:r,label:n,el:o="label",readOnly:i})=>{let a=(0,rR.mm)(e=>e.overrides),l=(0,rb.useMemo)(()=>a.fieldLabel||c_,[a]);return n?(0,rq.jsx)(l,{label:n,icon:t,endIcon:r,className:cb({readOnly:i}),readOnly:i,el:o,children:e}):(0,rq.jsx)(rq.Fragment,{children:e})};(0,rH.$)(),(0,rH.$)();var cx=(...e)=>[...e].filter(Boolean).join(" ");(0,rH.$)();var cy=()=>{if(void 0!==rb.default.useId)return rb.default.useId();let[e]=(0,rb.useState)((0,rW.$)());return e};(0,rH.$)();var cw={"FieldGroup-box":"_FieldGroup-box_gwfyv_1","FieldGroup-box--card":"_FieldGroup-box--card_gwfyv_9","FieldGroup-fieldset":"_FieldGroup-fieldset_gwfyv_16","FieldGroup-box--flush":"_FieldGroup-box--flush_gwfyv_42","FieldGroup--collapsed":"_FieldGroup--collapsed_gwfyv_85","FieldGroup--expanded":"_FieldGroup--expanded_gwfyv_90","FieldGroup-toggle":"_FieldGroup-toggle_gwfyv_94","FieldGroup--flush":"_FieldGroup--flush_gwfyv_119","FieldGroup-toggleIcon":"_FieldGroup-toggleIcon_gwfyv_138"};(0,rH.$)();var cI=({fieldGroupKey:e,defaultExpanded:t=!1})=>{let r=(0,rR.mm)(e=>e.dispatch),n=(0,rR.DQ)(),o=(0,rR.mm)(t=>t.state.ui.expandedFieldGroups[e]),[i,a]=(0,rb.useState)(t),l=n?null!=o?o:t:i;return{expanded:l,toggleExpanded:(0,rb.useCallback)(()=>{n?r({type:"setUi",ui:r=>{var n;return{expandedFieldGroups:(0,rH.s)((0,rH.X)({},r.expandedFieldGroups),{[e]:!(null!=(n=r.expandedFieldGroups[e])?n:t)})}}}):a(e=>!e)},[n,r,e,t]),unsetExpanded:(0,rb.useCallback)(()=>{n&&r({type:"setUi",ui:t=>{let r=(0,rH.X)({},t.expandedFieldGroups);return delete r[e],{expandedFieldGroups:r}}})},[n,r,e])}},cS=(0,ry.f)("FieldGroup",cw),cz=(0,ry.f)("FieldGroup-box",cw),cj=({variant:e="flush",collapsible:t=!1,label:r,icon:n,children:o,Label:i=ck,readOnly:a,expanded:l=!1,onToggle:s})=>{let c=cy();if(!rb.Children.toArray(o).some(e=>"string"!=typeof e||""!==e.trim()))return null;let u=(0,rq.jsx)("div",{id:c,className:cz({flush:"flush"===e,card:"card"===e}),children:(0,rq.jsx)("fieldset",{className:cS("fieldset"),children:o})});if(t){let t=(0,rq.jsx)("span",{className:cS("toggleIcon"),children:(0,rq.jsx)(rR.N8,{size:16})});return(0,rq.jsxs)("div",{className:cS({collapsed:!l,expanded:l,flush:"flush"===e}),"data-puck-field-group-collapsible":!0,children:[(0,rq.jsx)("button",{type:"button",className:cS("toggle"),"aria-expanded":l,"aria-controls":l?c:void 0,onClick:()=>null==s?void 0:s(!l),children:r?(0,rq.jsx)(ck,{label:r,icon:n,endIcon:t,el:"div",readOnly:a}):(0,rq.jsx)(c_,{label:"",icon:n,endIcon:t,el:"div",readOnly:a})}),l&&u]})}return(0,rq.jsx)("div",{className:cS({flush:"flush"===e}),children:(0,rq.jsx)(i,{label:r,icon:n,el:"div",readOnly:a,children:u})})},cE=e=>{var t,{collapsible:r=!0}=e,n=(0,rH.H)(e,["collapsible"]);let o=cy(),{expanded:i,toggleExpanded:a,unsetExpanded:l}=cI({fieldGroupKey:null!=(t=n.id)?t:o,defaultExpanded:n.defaultExpanded});return(0,rb.useEffect)(()=>()=>{n.id||l()},[l,n.id]),(0,rq.jsx)(cj,(0,rH.s)((0,rH.X)({},n),{collapsible:r,expanded:i,onToggle:a}))},cC=({children:e,className:t,collapsible:r=!1})=>(0,rq.jsx)("div",{className:cx(cS("item"),t),"data-puck-field-group-collapsible":r||void 0,children:e});cE.Item=e=>(0,rq.jsx)(cC,(0,rH.X)({},e)),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var cM={ArrayField:"_ArrayField_xob4n_5","ArrayField--isDraggingFrom":"_ArrayField--isDraggingFrom_xob4n_30","ArrayField-addButton":"_ArrayField-addButton_xob4n_38","ArrayField--hasItems":"_ArrayField--hasItems_xob4n_58","ArrayField-inner":"_ArrayField-inner_xob4n_93",ArrayFieldItem:"_ArrayFieldItem_xob4n_101","ArrayFieldItem--isDragging":"_ArrayFieldItem--isDragging_xob4n_110","ArrayFieldItem--isExpanded":"_ArrayFieldItem--isExpanded_xob4n_114","ArrayFieldItem-summary":"_ArrayFieldItem-summary_xob4n_132","ArrayFieldItem--noFields":"_ArrayFieldItem--noFields_xob4n_167","ArrayField--addDisabled":"_ArrayField--addDisabled_xob4n_176","ArrayFieldItem-body":"_ArrayFieldItem-body_xob4n_228","ArrayFieldItem-fieldset":"_ArrayFieldItem-fieldset_xob4n_237","ArrayFieldItem-rhs":"_ArrayFieldItem-rhs_xob4n_253","ArrayFieldItem-actions":"_ArrayFieldItem-actions_xob4n_259"};function cA(e,t){let r=(0,rb.useContext)(e);if(!r)throw Error("useContextStore must be used inside context");return(0,rG.f)(r,rV(t))}(0,rH.$)(),(0,rH.$)();var cP=(b={},{ctx:s=(0,rb.createContext)((0,rU.f)((0,rZ.f)(()=>b))),Provider:({children:e,value:t})=>{let[r]=(0,rb.useState)(()=>(0,rU.f)(()=>t));return(0,rq.jsx)(s.Provider,{value:r,children:e})}}),cO=()=>(0,rb.useContext)(cP.ctx);function cT(e){let t=(0,rb.useContext)(cP.ctx);if(!t)throw Error("useContextStore must be used inside context");return(0,rG.f)(t,rV(e))}(0,rH.$)(),(0,rH.$)();var cD=(0,ry.f)("DragIcon",{DragIcon:"_DragIcon_5e515_1","DragIcon--disabled":"_DragIcon--disabled_5e515_10"}),cL=({isDragDisabled:e})=>(0,rq.jsx)("div",{className:cD({disabled:e}),children:(0,rq.jsx)("svg",{viewBox:"0 0 20 20",width:"12",fill:"currentColor",children:(0,rq.jsx)("path",{d:"M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"})})});(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var cF=e=>{var t;let{event:r,source:n}=e,o=null!=(t=null==r?void 0:r.target)?t:null;return!!((null==n?void 0:n.handle)&&ai(o)&&n.handle.contains(o))},{Delay:c$,Distance:cB}=ld,cN=[new c$({value:200,tolerance:10})],cR=[new c$({value:200,tolerance:10}),new cB({value:5})],cW=({other:e=cR,mouse:t,touch:r=cN,activatorElements:n}={touch:cN,other:cR})=>{let[o]=(0,rb.useState)(()=>[lh.configure({activatorElements:n,activationConstraints(n,o){let{pointerType:i}=n;return"mouse"===i&&cF({event:n,source:o})?"function"==typeof t?t(n,o):t:"touch"===i?"function"==typeof r?r(n,o):r:"function"==typeof e?e(n,o):e}})]);return o};(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var cH=(e,t,r,n,o)=>{},cq="increasing";(0,rH.$)();var cX=(e,t)=>{if("dynamic"===e){if(!(Math.abs(t.y)>Math.abs(t.x)))return 0===t.x?null:t.x>0?"right":"left"}else if("x"===e)return 0===t.x?null:t.x>0?"right":"left";return 0===t.y?null:t.y>0?"down":"up"};(0,rH.$)(),(0,rH.$)();var cV={current:{x:0,y:0},delta:{x:0,y:0},previous:{x:0,y:0},direction:null};(0,rH.$)();var cU=({dragOperation:e,droppable:t})=>{let r=e.position.current;if(!r)return null;let{id:n}=t;return t.shape&&t.shape.containsPoint(r)?{id:n,value:1/oe.distance(t.shape.center,r),type:oQ.PointerIntersection,priority:oJ.High}:null};(0,rH.$)();var cG=(0,rU.f)(()=>({fallbackEnabled:!1})),cZ="",cY=(e,t=.05,r=()=>!1)=>n=>{var o,i,a,l,s;let{dragOperation:c,droppable:u}=n,{position:d}=c,p=null==(o=c.shape)?void 0:o.current,{shape:h}=u;if(!p||!h)return null;if(r()&&(null==d?void 0:d.current)){let{x:e,y:t}=p.center,{left:r,top:n,width:o,height:i}=p.boundingRectangle;p=new ot(r+(d.current.x-e),n+(d.current.y-t),o,i)}let{center:f}=p,{fallbackEnabled:v}=cG.getState(),g=((e,t="dynamic")=>(cV.current=e,cV.delta={x:e.x-cV.previous.x,y:e.y-cV.previous.y},cV.direction=cX(t,cV.delta)||cV.direction,(Math.abs(cV.delta.x)>10||Math.abs(cV.delta.y)>10)&&(cV.previous=oe.from(e)),cV))(d.current,e),m={direction:g.direction},{center:b}=h,_=((e,t,r,n=0)=>{let o=e.boundingRectangle,i=t.center;if("down"===r){let e=n*t.boundingRectangle.height;return o.bottom>=i.y+e}if("up"===r){let e=n*t.boundingRectangle.height;return o.top<i.y-e}if("left"===r){let e=n*t.boundingRectangle.width;return i.x-e>=o.left}let a=n*t.boundingRectangle.width;return o.right-a>=i.x})(p,h,g.direction,t);if((null==(i=c.source)?void 0:i.id)===u.id){let e=((e,t)=>{var r;let{dragOperation:n,droppable:o}=e,{shape:i}=o,{position:a}=n,l=null==(r=n.shape)?void 0:r.current;if(!l||!i)return null;let s=i.center,c=Math.sqrt(Math.pow(s.x-t.x,2)+Math.pow(s.y-t.y,2)),u=Math.sqrt(Math.pow(s.x-a.current.x,2)+Math.pow(s.y-a.current.y,2));return(cq=u===c?cq:u<c?"decreasing":"increasing",cH(l.center,s,o.id.toString(),"rebeccapurple"),"decreasing"===cq)?{id:o.id,value:1,type:oQ.Collision}:null})(n,g.previous);if(cH(f,b,u.id.toString(),"yellow"),e)return(0,rH.s)((0,rH.X)({},e),{priority:oJ.Highest,data:m})}let k=p.intersectionArea(h),x=k/h.area;if(k&&_){cH(f,b,u.id.toString(),"green",g.direction);let e={id:u.id,value:x,priority:oJ.High,type:oQ.Collision},t=cZ===u.id;return cZ="",(0,rH.s)((0,rH.X)({},e),{id:t?"flush":e.id,data:m})}if(v&&(null==(a=c.source)?void 0:a.id)!==u.id){let t=h.boundingRectangle.right>p.boundingRectangle.left&&h.boundingRectangle.left<p.boundingRectangle.right,r=h.boundingRectangle.bottom>p.boundingRectangle.top&&h.boundingRectangle.top<p.boundingRectangle.bottom;if("y"===e&&t||r){let t=(e=>{let{dragOperation:t,droppable:r}=e,{shape:n,position:o}=t;if(!r.shape)return null;let i=n?ot.from(n.current.boundingRectangle).corners:void 0,a=ot.from(r.shape.boundingRectangle).corners.reduce((e,t,r)=>{var n;return e+oe.distance(oe.from(t),null!=(n=null==i?void 0:i[r])?n:o.current)},0);return{id:r.id,value:1/(a/4),type:oQ.Collision,priority:oJ.Normal}})(n);if(t){let r=cX(e,{x:p.center.x-((null==(l=u.shape)?void 0:l.center.x)||0),y:p.center.y-((null==(s=u.shape)?void 0:s.center.y)||0)});return(m.direction=r,k)?(cH(f,b,u.id.toString(),"red",r||""),cZ=u.id,(0,rH.s)((0,rH.X)({},t),{priority:oJ.Low,data:m})):(cH(f,b,u.id.toString(),"orange",r||""),(0,rH.s)((0,rH.X)({},t),{priority:oJ.Lowest,data:m}))}}}return cH(f,b,u.id.toString(),"hotpink"),null};(0,rH.$)();var cK=(e,t="ltr")=>"up"===e||"ltr"===t&&"left"===e||"rtl"===t&&"right"===e?"before":"after",cJ=({position:e,sourceIndex:t,targetIndex:r,isSameZone:n})=>{let o=r;return n&&o>=t&&(o-=1),"after"===e&&(o+=1),o},cQ=({children:e,onDragStart:t,onDragEnd:r,onMove:n})=>{let o=cW({mouse:[new ld.Distance({value:5})]});return(0,rq.jsx)(lH,{sensors:o,onDragStart:e=>{var r,n;return t(null!=(n=null==(r=e.operation.source)?void 0:r.id.toString())?n:"")},onDragOver:(e,t)=>{var r;e.preventDefault();let{operation:o}=e,{source:i,target:a}=o;if(!i||!a)return;let l=i.data.index,s=a.data.index,c=null==(r=t.collisionObserver.collisions[0])?void 0:r.data;l!==s&&i.id!==a.id&&n({source:l,target:cJ({position:cK(null==c?void 0:c.direction),sourceIndex:l,targetIndex:s,isSameZone:!0})})},onDragEnd:()=>{setTimeout(()=>{r()},250)},children:e})},c0=({id:e,index:t,disabled:r,children:n,type:o="item"})=>{let{ref:i,isDragging:a,isDropping:l,handleRef:s}=sG({id:e,type:o,index:t,disabled:r,data:{index:t},collisionDetector:cY("y")});return n({isDragging:a,isDropping:l,ref:i,handleRef:s})};(0,rH.$)();var c1=(0,rb.createContext)({}),c2=()=>{let e=(0,rb.useContext)(c1);return(0,rH.s)((0,rH.X)({},e),{readOnlyFields:e.readOnlyFields||{}})},c4=({children:e,name:t,subName:r,wildcardName:n=t,readOnlyFields:o})=>{let i=`${t}.${r}`,a=`${n}.${r}`,l=(0,rb.useMemo)(()=>Object.keys(o).reduce((e,r)=>{if(r.indexOf(i)>-1||r.indexOf(a)>-1){let i=new RegExp(`^(${t}|${n}).`.replace(/\[/g,"\\[").replace(/\]/g,"\\]").replace(/\./g,"\\.").replace(/\*/g,"\\*")),a=r.replace(i,"");return(0,rH.s)((0,rH.X)({},e),{[a]:o[r]})}return e},{}),[t,r,n,o]);return(0,rq.jsx)(c1.Provider,{value:{readOnlyFields:l,localName:r},children:e})};(0,rH.$)();var c3=(e,t)=>t.split(".").reduce((e,t)=>{if(!e)return;let[r,n]=t.replace("]","").split("["),o=e[r];return n&&o?o[parseInt(n)]:o},e);(0,rH.$)(),(0,rH.$)();var c5=(e,t)=>!!t&&(null==e?void 0:e[t])===null,c6=(e,t)=>{var r;return!(!t||"slot"===t.type||c5(e,t.type))&&(null==(r=t.visible)||r)};(0,rH.$)();var c8=(0,rb.memo)(({field:e,id:t,index:r,name:n,subName:o,localName:i,onChange:a,forceReadOnly:l})=>{let s=void 0!==r?`${n}[${r}]`:n,c=n?`${s}.${o}`:o,u=void 0!==r?`${i}[${r}]`:null!=i?i:o,d=void 0!==r?`${i}[*]`:i,p=`${u}.${o}`,h=`${d}.${o}`,{readOnlyFields:f}=c2(),v=l||(void 0!==f[c]?f[p]:f[h]),g=e.label||o;return(0,rq.jsx)(c4,{name:u,wildcardName:d,subName:o,readOnlyFields:f,children:(0,rq.jsx)(uj,{name:c,label:g,id:t,readOnly:v,field:(0,rH.s)((0,rH.X)({},e),{label:g}),onChange:(e,t)=>{a(e,t,o)}})})}),c9=(0,ry.f)("ArrayField",cM),c7=(0,ry.f)("ArrayFieldItem",cM),ue=(0,rb.memo)(({index:e,originalIndex:t,field:r,name:n})=>{let o=cT(t=>c3(t,`${[n]}[${e}]`)),i=(0,rR.mP)("field-arrayitem-summary",{index:t});return(0,rb.useMemo)(()=>o&&r.getItemSummary?r.getItemSummary(o,e):i,[o,r,t,e,i])}),ut=(0,rb.memo)(({id:e,arrayId:t,index:r,dragIndex:n,originalIndex:o,field:i,onChange:a,onToggleExpand:l,readOnly:s,actions:c,name:u,localName:d})=>{let p=(0,rR.mm)(e=>e.overrides.fieldTypes),h=(0,rR.mm)(r=>{var n;return(null==(n=r.state.ui.arrayState[t])?void 0:n.openId)===e}),f=(0,rR.mm)(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),v=(0,rb.useMemo)(()=>!!i.arrayFields&&Object.values(i.arrayFields).some(e=>c6(p,e)),[i.arrayFields,p]);return(0,rq.jsx)(c0,{id:e,index:n,disabled:s,children:({isDragging:t,ref:n,handleRef:p})=>(0,rq.jsxs)("div",{ref:n,className:c7({isExpanded:h&&v,isDragging:t,noFields:!v}),children:[(0,rq.jsxs)("div",{ref:p,onClick:r=>{t||(r.preventDefault(),r.stopPropagation(),v&&l(e,h))},className:c7("summary"),children:[(0,rq.jsx)(ue,{index:r,originalIndex:o,field:i,name:u}),(0,rq.jsxs)("div",{className:c7("rhs"),children:[!s&&(0,rq.jsx)("div",{className:c7("actions"),children:c}),(0,rq.jsx)("div",{children:(0,rq.jsx)(cL,{})})]})]}),(0,rq.jsx)("div",{className:c7("body"),children:h&&v&&(0,rq.jsx)("fieldset",{className:c7("fieldset"),children:Object.keys(i.arrayFields).map(t=>{let n=i.arrayFields[t];return(0,rq.jsx)(c8,{id:`${e}_${t}`,name:u,index:r,subName:t,localName:d,field:n,onChange:a,forceReadOnly:!f},`${e}_${t}_${r}`)})})})]})})});(0,rH.$)(),(0,rH.$)();var ur=(e,t=!0)=>cT(r=>t?c3(r,e):void 0),un=(0,ry.f)("Input",cm);(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var uo=(e,t,{tracked:r=!0,fallback:n}={})=>{let o=ur(e,r),i=(0,rR.mm)(t=>t.state.ui.field.focus===e),[a,l]=(0,rb.useState)(o),s=(0,rb.useCallback)((e,...r)=>{l(e),t(e,...r)},[t]);return((0,rb.useEffect)(()=>{r&&(i||l(o))},[r,i,o]),r)?[void 0!==n&&null==a?n:a,s]:[void 0,t]},ui=(0,ry.f)("Input",cm),ua=({field:e,onChange:t,readOnly:r,id:n,name:o=n,label:i,labelIcon:a,Label:l})=>{let[s,c]=uo(o,t,{fallback:""});return(0,rq.jsx)(l,{label:i||o,icon:a||(0,rq.jsxs)(rq.Fragment,{children:["text"===e.type&&(0,rq.jsx)(rR.sn,{size:16}),"number"===e.type&&(0,rq.jsx)(rR.e5,{size:16})]}),readOnly:r,children:(0,rq.jsx)("input",{className:ui("input"),autoComplete:"off",type:e.type,title:i||o,name:o,value:s,onChange:t=>{if("number"===e.type){let r=Number(t.currentTarget.value);(void 0===e.min||!(r<e.min))&&(void 0!==e.max&&r>e.max||c(r))}else c(t.currentTarget.value)},readOnly:r,tabIndex:r?-1:void 0,id:n,min:"number"===e.type?e.min:void 0,max:"number"===e.type?e.max:void 0,placeholder:"text"===e.type||"number"===e.type?e.placeholder:void 0,step:"number"===e.type?e.step:void 0})})};(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var ul={"ExternalInput-actions":"_ExternalInput-actions_143vl_1","ExternalInput-button":"_ExternalInput-button_143vl_5","ExternalInput--dataSelected":"_ExternalInput--dataSelected_143vl_34","ExternalInput--readOnly":"_ExternalInput--readOnly_143vl_41","ExternalInput-detachButton":"_ExternalInput-detachButton_143vl_48",ExternalInput:"_ExternalInput_143vl_1",ExternalInputModal:"_ExternalInputModal_143vl_118","ExternalInputModal-grid":"_ExternalInputModal-grid_143vl_128","ExternalInputModal--filtersToggled":"_ExternalInputModal--filtersToggled_143vl_139","ExternalInputModal-filters":"_ExternalInputModal-filters_143vl_144","ExternalInputModal-masthead":"_ExternalInputModal-masthead_143vl_164","ExternalInputModal-tableWrapper":"_ExternalInputModal-tableWrapper_143vl_173","ExternalInputModal-table":"_ExternalInputModal-table_143vl_173","ExternalInputModal-thead":"_ExternalInputModal-thead_143vl_189","ExternalInputModal-th":"_ExternalInputModal-th_143vl_189","ExternalInputModal-td":"_ExternalInputModal-td_143vl_204","ExternalInputModal-tr":"_ExternalInputModal-tr_143vl_210","ExternalInputModal-tbody":"_ExternalInputModal-tbody_143vl_217","ExternalInputModal--hasData":"_ExternalInputModal--hasData_143vl_244","ExternalInputModal-loadingBanner":"_ExternalInputModal-loadingBanner_143vl_248","ExternalInputModal--isLoading":"_ExternalInputModal--isLoading_143vl_265","ExternalInputModal-searchForm":"_ExternalInputModal-searchForm_143vl_269","ExternalInputModal-search":"_ExternalInputModal-search_143vl_269","ExternalInputModal-searchIcon":"_ExternalInputModal-searchIcon_143vl_306","ExternalInputModal-searchIconText":"_ExternalInputModal-searchIconText_143vl_333","ExternalInputModal-searchInput":"_ExternalInputModal-searchInput_143vl_343","ExternalInputModal-searchActions":"_ExternalInputModal-searchActions_143vl_358","ExternalInputModal-searchActionIcon":"_ExternalInputModal-searchActionIcon_143vl_371","ExternalInputModal-footerContainer":"_ExternalInputModal-footerContainer_143vl_375","ExternalInputModal-footer":"_ExternalInputModal-footer_143vl_375","ExternalInputModal-field":"_ExternalInputModal-field_143vl_388"};(0,rH.$)(),(0,rH.$)();var us=(0,ry.f)("Modal",{Modal:"_Modal_g5xob_1","Modal--isOpen":"_Modal--isOpen_g5xob_15","Modal-inner":"_Modal-inner_g5xob_19"}),uc=({children:e,onClose:t,isOpen:r})=>{let[n,o]=(0,rb.useState)(null);return((0,rb.useEffect)(()=>{o(document.getElementById("puck-portal-root"))},[]),n)?(0,lw.createPortal)((0,rq.jsx)("div",{className:us({isOpen:r}),onClick:t,children:(0,rq.jsx)("div",{className:us("inner"),onClick:e=>e.stopPropagation(),children:e})}),n):(0,rq.jsx)("div",{})};(0,rH.$)(),(0,rH.$)();var uu=(0,ry.f)("Heading",{Heading:"_Heading_97eh4_1","Heading--xxxxl":"_Heading--xxxxl_97eh4_12","Heading--xxxl":"_Heading--xxxl_97eh4_18","Heading--xxl":"_Heading--xxl_97eh4_22","Heading--xl":"_Heading--xl_97eh4_26","Heading--l":"_Heading--l_97eh4_30","Heading--m":"_Heading--m_97eh4_34","Heading--s":"_Heading--s_97eh4_38","Heading--xs":"_Heading--xs_97eh4_42"}),ud=({children:e,rank:t,size:r="m"})=>{let n=t?`h${t}`:"span";return(0,rq.jsx)(n,{className:uu({[r]:!0}),children:e})};(0,rH.$)();var up=(0,ry.f)("ExternalInput",ul),uh=(0,ry.f)("ExternalInputModal",ul),uf=({count:e})=>{let t=(0,rR.mP)("field-external-result-singular",{count:e}),r=(0,rR.mP)("field-external-result-plural",{count:e});return(0,rq.jsx)("span",{className:uh("footer"),children:1===e?t:r})},uv={},ug=({field:e,onChange:t,value:r=null,name:n,id:o,readOnly:i})=>{var a;let{mapProp:l=e=>e,mapRow:s=e=>e,filterFields:c}=e||{},{enabled:u}=null!=(a=e.cache)?a:{enabled:!0},[d,p]=(0,rb.useState)([]),[h,f]=(0,rb.useState)(!1),[v,g]=(0,rb.useState)(!0),m=!!c,[b,_]=(0,rb.useState)(e.initialFilters||{}),[k,x]=(0,rb.useState)(m),y=(0,rb.useMemo)(()=>d.map(s),[d]),w=(0,rb.useMemo)(()=>{let e=new Set;for(let t of y)for(let r of Object.keys(t))("string"==typeof t[r]||"number"==typeof t[r]||(0,rb.isValidElement)(t[r]))&&e.add(r);return Array.from(e)},[y]),[I,S]=(0,rb.useState)(e.initialQuery||""),z=(0,rb.useCallback)((t,r)=>(0,rH._)(null,null,function*(){let n;g(!0);let i=`${o}-${t}-${JSON.stringify(r)}`;(n=u&&uv[i]?uv[i]:yield e.fetchList({query:t,filters:r}))&&(p(n),g(!1),u&&(uv[i]=n))}),[o,e]),j=(0,rb.useCallback)(t=>e.renderFooter?e.renderFooter(t):(0,rq.jsx)(uf,{count:t.items.length}),[e.renderFooter]);(0,rb.useEffect)(()=>{z(I,b)},[]);let E=(0,rR.mP)("field-external-item"),C=(0,rR.mP)("field-external-search"),M=(0,rR.mP)("field-external-togglefilters"),A=(0,rR.mP)("field-external-selectdata");return(0,rq.jsxs)("div",{className:up({dataSelected:!!r,modalVisible:h,readOnly:i}),id:o,children:[(0,rq.jsxs)("div",{className:up("actions"),children:[(0,rq.jsx)("button",{type:"button",onClick:()=>f(!0),className:up("button"),disabled:i,children:r?e.getItemSummary?e.getItemSummary(r):E:(0,rq.jsxs)(rq.Fragment,{children:[(0,rq.jsx)(rR.at,{size:"16"}),(0,rq.jsx)("span",{children:e.placeholder})]})}),r&&(0,rq.jsx)("button",{type:"button",className:up("detachButton"),onClick:()=>{t(null)},disabled:i,children:(0,rq.jsx)(rR.XI,{size:16})})]}),(0,rq.jsx)(uc,{onClose:()=>f(!1),isOpen:h,children:(0,rq.jsxs)("form",{className:uh({isLoading:v,loaded:!v,hasData:y.length>0,filtersToggled:k}),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),z(I,b)},children:[(0,rq.jsx)("div",{className:uh("masthead"),children:e.showSearch?(0,rq.jsxs)("div",{className:uh("searchForm"),children:[(0,rq.jsxs)("label",{className:uh("search"),children:[(0,rq.jsx)("span",{className:uh("searchIconText"),children:C}),(0,rq.jsx)("div",{className:uh("searchIcon"),children:(0,rq.jsx)(rR.BH,{size:"18"})}),(0,rq.jsx)("input",{className:uh("searchInput"),name:"q",type:"search",placeholder:e.placeholder,onChange:e=>{S(e.currentTarget.value)},autoComplete:"off",value:I})]}),(0,rq.jsxs)("div",{className:uh("searchActions"),children:[(0,rq.jsx)(cg,{type:"submit",loading:v,fullWidth:!0,children:C}),m&&(0,rq.jsx)("div",{className:uh("searchActionIcon"),children:(0,rq.jsx)(rR.eu,{type:"button",title:M,onClick:e=>{e.preventDefault(),e.stopPropagation(),x(!k)},children:(0,rq.jsx)(rR.KH,{size:20})})})]})]}):(0,rq.jsx)(ud,{rank:"2",size:"xs",children:e.placeholder||A})}),(0,rq.jsxs)("div",{className:uh("grid"),children:[m&&(0,rq.jsx)("div",{className:uh("filters"),children:m&&Object.keys(c).map(e=>{let t=c[e];return(0,rq.jsx)("div",{className:uh("field"),children:(0,rq.jsx)(c_,{label:t.label||e,children:(0,rq.jsx)(uC,{field:t,id:`external_field_${e}_filter`,value:b[e],onChange:t=>{_(r=>{let n=(0,rH.s)((0,rH.X)({},r),{[e]:t});return z(I,n),n})}})})},e)})}),(0,rq.jsxs)("div",{className:uh("tableWrapper"),children:[(0,rq.jsxs)("table",{className:uh("table"),children:[(0,rq.jsx)("thead",{className:uh("thead"),children:(0,rq.jsx)("tr",{className:uh("tr"),children:w.map(e=>(0,rq.jsx)("th",{className:uh("th"),style:{textAlign:"left"},children:e},e))})}),(0,rq.jsx)("tbody",{className:uh("tbody"),children:y.map((e,r)=>(0,rq.jsx)("tr",{style:{whiteSpace:"nowrap"},className:uh("tr"),onClick:()=>{t(l(d[r])),f(!1)},children:w.map(t=>(0,rq.jsx)("td",{className:uh("td"),children:e[t]},t))},r))})]}),(0,rq.jsx)("div",{className:uh("loadingBanner"),children:(0,rq.jsx)(rR.cD,{size:24})})]})]}),(0,rq.jsx)("div",{className:uh("footerContainer"),children:(0,rq.jsx)(j,{items:y})})]})})]})};(0,rH.$)();var um=(0,ry.f)("Input",cm);(0,rH.$)();var ub=(0,ry.f)("Input",cm);(0,rH.$)();var u_=(0,ry.f)("Input",cm);(0,rH.$)(),(0,rH.$)();var uk=(0,rb.memo)(e=>{var t;return(0,rq.jsx)(r_.x,(0,rH.s)((0,rH.X)({},e),{editor:null,menu:(0,rq.jsx)(rN.h,{field:e.field,editor:null,editorState:null,readOnly:null!=(t=e.readOnly)&&t}),children:(0,rq.jsx)("div",{className:"rich-text",dangerouslySetInnerHTML:{__html:e.content},contentEditable:!0})}))});uk.displayName="EditorFallback";var ux=(0,rb.lazy)(()=>e.A(9530).then(e=>({default:e.Editor})));(0,rH.$)(),(0,rH.$)();var uy=(e,t)=>{var r;return"object"===e.type&&!!e.collapsible&&!(null==t?void 0:t.object)&&Object.values(null!=(r=e.objectFields)?r:{}).some(e=>c6(t,e))},uw=(0,ry.f)("Input",cm),uI=(0,ry.f)("InputWrapper",cm),uS={array:({field:e,onChange:t,id:r,name:n=r,label:o,labelIcon:i,readOnly:a,Label:l=e=>(0,rq.jsx)("div",(0,rH.X)({},e))})=>{let s=(0,rR.mm)(e=>e.setUi),c=(0,rR.jG)(),u=cO(),{localName:d=n}=c2(),p=()=>{var e;return null!=(e=c3(u.getState(),n))?e:[]},h=(0,rb.useCallback)(()=>{var e;let{state:t}=c.getState(),n=t.ui.arrayState[r];return(null==(e=null==n?void 0:n.items)?void 0:e.length)?n:{items:Array.from(p()||[]).map((e,t)=>({_originalIndex:t,_currentIndex:t,_arrayId:`${r}-${t}`})),openId:""}},[c,r,p,n]),f=cT(()=>p().length),v=(0,rb.useMemo)(h,[h]),g=(0,rR.mm)(e=>{let t=e.state.ui.arrayState[r];return null!=t?t:v}),m=(0,rR.jG)(),b=(0,rb.useCallback)(e=>{let t=m.getState().state;return{arrayState:(0,rH.s)((0,rH.X)({},t.ui.arrayState),{[r]:(0,rH.X)((0,rH.X)({},h()),e)})}},[m]),_=(0,rb.useCallback)(()=>h().items.reduce((e,t)=>t._originalIndex>e?t._originalIndex:e,-1),[]),k=(0,rb.useCallback)(e=>{let t=_(),n=h(),o=Array.from(e||[]).map((e,o)=>{var i,a,l;let s=n.items[o],c={_originalIndex:null!=(i=null==s?void 0:s._originalIndex)?i:t+1,_currentIndex:null!=(a=null==s?void 0:s._currentIndex)?a:o,_arrayId:(null==(l=n.items[o])?void 0:l._arrayId)||`${r}-${t+1}`};return c._originalIndex>t&&(t=c._originalIndex),c});return(0,rH.s)((0,rH.X)({},n),{items:o})},[]),[x,y]=(0,rb.useState)(""),w=!!x,I=(0,rb.useRef)([]);(0,rb.useEffect)(()=>{I.current=p()},[]);let S=(0,rb.useCallback)(t=>{if("array"!==e.type||!e.arrayFields)return;let r=m.getState().config;return(0,rw.h)({value:t,fields:e.arrayFields,mappers:{slot:({value:e})=>e.map(e=>(0,rW.l)(e,r,!0))},config:r})},[m,e]),z=(0,rb.useCallback)(()=>{let e=h(),t=e.items.map((e,t)=>(0,rH.s)((0,rH.X)({},e),{_currentIndex:t})),n=m.getState().state;s({arrayState:(0,rH.s)((0,rH.X)({},n.ui.arrayState),{[r]:(0,rH.s)((0,rH.X)({},e),{items:t})})},!1)},[]),j=(0,rb.useCallback)(e=>{s(b(k(e)),!1),t(e)},[k,s,b,t]);(0,rb.useEffect)(()=>{s(b(k(p())),!1)},[f]);let E=(0,rR.mP)("field-arrayitem-duplicate"),C=(0,rR.mP)("field-arrayitem-delete");if("array"!==e.type||!e.arrayFields)return null;let M=void 0!==e.max&&(null==g?void 0:g.items.length)>=e.max||a;return(0,rq.jsx)(l,{label:o||n,icon:i||(0,rq.jsx)(rR.IQ,{size:16}),el:"div",readOnly:a,children:(0,rq.jsx)(cQ,{onDragStart:e=>{I.current=p(),y(e),z()},onDragEnd:()=>{y(""),t(I.current);let e=u.getState();u.setState(ch(e,n,I.current)),z()},onMove:e=>{let t=h();if(t.items[e.source]._arrayId!==x)return;let n=(0,rR.wL)(I.current,e.source,e.target),o=(0,rR.wL)(t.items,e.source,e.target),i=m.getState().state;s({arrayState:(0,rH.s)((0,rH.X)({},i.ui.arrayState),{[r]:(0,rH.s)((0,rH.X)({},t),{items:o})})},!1),I.current=n},children:(0,rq.jsxs)("div",{className:c9({hasItems:f>0,addDisabled:M}),children:[g.items.length>0&&(0,rq.jsx)("div",{className:c9("inner"),"data-dnd-container":!0,children:g.items.map((o,i)=>{let{_arrayId:l=`${r}-${i}`,_originalIndex:c=i,_currentIndex:u=i}=o;return(0,rq.jsx)(ut,{index:u,dragIndex:i,originalIndex:c,arrayId:r,id:l,readOnly:a,field:e,name:n,localName:d,onChange:(e,r,n)=>{let o=p(),a=Array.from(o||[])[i]||{};t((0,rR.H)(o,i,(0,rH.s)((0,rH.X)({},a),{[n]:e})),r)},onToggleExpand:(e,t)=>{t?s(b({openId:""})):s(b({openId:e}))},actions:(0,rq.jsxs)(rq.Fragment,{children:[(0,rq.jsx)("div",{className:c7("action"),children:(0,rq.jsx)(rR.eu,{type:"button",disabled:!!M,onClick:e=>{e.stopPropagation();let t=[...p()||[]],r=S(t[i]);t.splice(i,0,r),j(t)},title:E,children:(0,rq.jsx)(rR._0,{size:16})})}),(0,rq.jsx)("div",{className:c7("action"),children:(0,rq.jsx)(rR.eu,{type:"button",disabled:void 0!==e.min&&e.min>=g.items.length,onClick:e=>{e.stopPropagation();let t=[...p()||[]];t.splice(i,1),j(t)},title:C,children:(0,rq.jsx)(rR.Me,{size:16})})})]})},l)})}),!M&&(0,rq.jsx)("button",{type:"button",className:c9("addButton"),onClick:()=>{var t;if(w)return;let r=p()||[],n="function"==typeof e.defaultItemProps?e.defaultItemProps(r.length):null!=(t=e.defaultItemProps)?t:{};j([...r,(0,rw.g)(S(n),e.arrayFields)])},children:(0,rq.jsx)(rR.r3,{size:21})})]})})})},external:({field:e,onChange:t,id:r,name:n=r,label:o,labelIcon:i,Label:a,readOnly:l})=>{var s,c,u;let d=ur(n),p=(0,rR.mP)("field-external-selectdata");return((0,rb.useEffect)(()=>{e.adaptor&&console.error("Warning: The `adaptor` API is deprecated. Please use updated APIs on the `external` field instead. This will be a breaking change in a future release.")},[]),"external"!==e.type)?null:(0,rq.jsx)(a,{label:o||n,icon:i||(0,rq.jsx)(rR.at,{size:16}),el:"div",children:(0,rq.jsx)(ug,{name:n,field:(0,rH.s)((0,rH.X)({},e),{placeholder:(null==(s=e.adaptor)?void 0:s.name)?`Select from ${e.adaptor.name}`:e.placeholder||p,mapProp:(null==(c=e.adaptor)?void 0:c.mapProp)||e.mapProp,mapRow:e.mapRow,fetchList:(null==(u=e.adaptor)?void 0:u.fetchList)?()=>(0,rH._)(null,null,function*(){return yield e.adaptor.fetchList(e.adaptorParams)}):e.fetchList}),onChange:t,value:d,id:r,readOnly:l})})},object:({field:e,onChange:t,id:r,name:n,label:o,labelIcon:i,Label:a,readOnly:l,expanded:s,onToggle:c})=>{var u;let d=null!=n?n:r,{localName:p=d}=c2(),h=cO(),f=(0,rR.mm)(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),v=(0,rR.mm)(e=>e.overrides.fieldTypes);if("object"!==e.type||!e.objectFields)return null;let g=Object.keys(e.objectFields).filter(t=>c6(v,e.objectFields[t])),m={label:o||n,icon:i||(0,rq.jsx)(rR.WP,{size:16}),readOnly:l};return 0===g.length?(0,rq.jsx)(a,(0,rH.s)((0,rH.X)({},m),{el:"div"})):(0,rq.jsx)(cj,(0,rH.s)((0,rH.X)({},m),{Label:a,variant:null!=(u=e.variant)?u:"card",collapsible:e.collapsible,expanded:s,onToggle:c,children:g.map(n=>{let o=e.objectFields[n],i=`${p}.${n}`;return(0,rq.jsx)(cC,{collapsible:uy(o,v),children:(0,rq.jsx)(c8,{id:`${r}_${n}`,name:d,subName:n,localName:p,field:o,forceReadOnly:!f,onChange:(e,r,n)=>{var o;let i=null!=(o=c3(h.getState(),d))?o:{};i[n]!==e&&t((0,rH.s)((0,rH.X)({},i),{[n]:e}),r)}})},i)})}))},select:({field:e,onChange:t,label:r,labelIcon:n,Label:o,id:i,name:a=i,readOnly:l})=>{let s=ur(a);return"select"===e.type&&e.options?(0,rq.jsx)(o,{label:r||a,icon:n||(0,rq.jsx)(rR.N8,{size:16}),readOnly:l,children:(0,rq.jsxs)("div",{className:ub("select"),children:[(0,rq.jsx)("select",{id:i,title:r||a,className:ub("input"),disabled:l,onChange:e=>{t(JSON.parse(e.target.value).value)},value:JSON.stringify({value:s}),children:e.options.map(e=>(0,rq.jsx)("option",{label:e.label,value:JSON.stringify({value:e.value})},e.label+JSON.stringify(e.value)))}),(0,rq.jsx)(rR.N8,{size:18,className:ub("selectIcon")})]})}):null},textarea:({field:e,onChange:t,readOnly:r,id:n,name:o=n,label:i,labelIcon:a,Label:l})=>{let[s,c]=uo(o,t,{fallback:""});return(0,rq.jsx)(l,{label:i||o,icon:a||(0,rq.jsx)(rR.sn,{size:16}),readOnly:r,children:(0,rq.jsx)("textarea",{id:n,className:u_("input"),autoComplete:"off",name:o,value:s,onChange:e=>c(e.currentTarget.value),readOnly:r,tabIndex:r?-1:void 0,rows:5,placeholder:"textarea"===e.type?e.placeholder:void 0})})},radio:({field:e,onChange:t,readOnly:r,id:n,name:o=n,label:i,labelIcon:a,Label:l})=>{let s=ur(o);return"radio"===e.type&&e.options?(0,rq.jsx)(l,{icon:a||(0,rq.jsx)(rR.i2,{size:16}),label:i||o,readOnly:r,el:"div",children:(0,rq.jsx)("div",{className:um("radioGroupItems"),id:n,children:e.options.map(e=>{var n;return(0,rq.jsxs)("label",{className:um("radio"),children:[(0,rq.jsx)("input",{type:"radio",className:um("radioInput"),value:JSON.stringify({value:e.value}),name:o,onChange:e=>{t(JSON.parse(e.target.value).value)},disabled:r,checked:s===e.value}),(0,rq.jsx)("div",{className:um("radioInner"),children:e.label||(null==(n=e.value)?void 0:n.toString())})]},e.label+e.value)})})}):null},checkbox:({field:e,onChange:t,readOnly:r,id:n,name:o=n,label:i,labelIcon:a,Label:l})=>{let s=ur(o);if("checkbox"!==e.type||!e.options)return null;let c=Array.isArray(s)?s:[];return(0,rq.jsx)(l,{icon:a||(0,rq.jsx)(rR.W1,{size:16}),label:i||o,readOnly:r,el:"div",children:(0,rq.jsx)("div",{className:un("checkboxGroupItems"),id:n,children:e.options.map(n=>{var o;return(0,rq.jsxs)("label",{className:un("checkbox"),children:[(0,rq.jsx)("input",{type:"checkbox",className:un("checkboxInput"),onChange:r=>{t(e.options.filter(e=>e.value===n.value?r.target.checked:c.includes(e.value)).map(e=>e.value))},disabled:r,checked:c.includes(n.value)}),(0,rq.jsx)("span",{className:un("checkboxLabel"),children:n.label||(null==(o=n.value)?void 0:o.toString())})]},n.label+JSON.stringify(n.value))})})})},text:ua,number:ua,richtext:({onChange:e,readOnly:t=!1,id:r,name:n=r,label:o,labelIcon:i,Label:a,field:l})=>{let s={onChange:e,content:ur(n),readOnly:t,field:l,id:r,name:n};return(0,rq.jsx)(rq.Fragment,{children:(0,rq.jsx)(a,{label:o||n,icon:i||(0,rq.jsx)(rR.sn,{size:16}),readOnly:t,el:"div",children:(0,rq.jsx)(rb.Suspense,{fallback:(0,rq.jsx)(uk,(0,rH.X)({},s)),children:(0,rq.jsx)(ux,(0,rH.X)({},s))})})})}};function uz(e){var t,r,n;let o=(0,rR.mm)(e=>e.dispatch),i=(0,rR.mm)(e=>e.overrides),a=(0,rR.mm)(rV(e=>{var t;return null==(t=e.selectedItem)?void 0:t.readOnly})),l=(0,rb.useContext)(c1),{id:s,Label:c=ck}=e,u=e.field,d=u.label,p=u.labelIcon,h=cy(),f=s||h,v=(0,rb.useMemo)(()=>{var e,t,r,n,o,a,l,s,c,u,d;return(0,rH.s)((0,rH.X)({},i.fieldTypes),{custom:null==(e=i.fieldTypes)?void 0:e.custom,array:(null==(t=i.fieldTypes)?void 0:t.array)||uS.array,external:(null==(r=i.fieldTypes)?void 0:r.external)||uS.external,object:(null==(n=i.fieldTypes)?void 0:n.object)||uS.object,select:(null==(o=i.fieldTypes)?void 0:o.select)||uS.select,textarea:(null==(a=i.fieldTypes)?void 0:a.textarea)||uS.textarea,radio:(null==(l=i.fieldTypes)?void 0:l.radio)||uS.radio,checkbox:(null==(s=i.fieldTypes)?void 0:s.checkbox)||uS.checkbox,text:(null==(c=i.fieldTypes)?void 0:c.text)||uS.text,number:(null==(u=i.fieldTypes)?void 0:u.number)||uS.number,richtext:(null==(d=i.fieldTypes)?void 0:d.richtext)||uS.richtext})},[i]),g="custom"===u.type||!!(null==(t=i.fieldTypes)?void 0:t[u.type]),m=null!=(r=e.name)?r:f,b=cO(),_=(0,rb.useMemo)(()=>g?(t,r)=>{var n;null==(n=e.onChange)||n.call(e,t,r),b.setState(ch(b.getState(),m,t))}:e.onChange,[g,e.onChange,m,b]),[k,x]=uo(m,_,{tracked:g}),y=(0,rb.useMemo)(()=>(0,rH.s)((0,rH.X)({},e),{field:u,label:d,labelIcon:p,Label:c,id:f,value:k,onChange:x}),[e,u,d,p,c,f,k,x]),w=(0,rb.useCallback)(e=>{y.name&&("INPUT"===e.target.nodeName||"TEXTAREA"===e.target.nodeName)&&(e.stopPropagation(),o({type:"setUi",ui:{field:{focus:y.name}}}))},[y.name]),I=(0,rb.useCallback)(e=>{"name"in e.target&&o({type:"setUi",ui:{field:{focus:null}}})},[]),S=(0,rb.useMemo)(()=>"custom"!==u.type&&"slot"!==u.type?uS[u.type]:e=>null,[u.type]),z="custom"===u.type?u.key:void 0,j=(0,rb.useMemo)(()=>"custom"!==u.type||v[u.type]?"slot"!==u.type?v[u.type]:void 0:u.render?u.render:null,[u.type,z,v]);if(!c6(i.fieldTypes,u))return null;if(!j)throw Error(`Field type for ${u.type} did not exist.`);return(0,rq.jsx)(c1.Provider,{value:{readOnlyFields:l.readOnlyFields||a||{},localName:null!=(n=l.localName)?n:y.name},children:(0,rq.jsx)("div",{className:uI(),"data-puck-field-group-collapsible":uy(u,i.fieldTypes)||void 0,onFocus:w,onBlur:I,onClick:e=>{e.stopPropagation()},children:(0,rq.jsx)(j,(0,rH.s)((0,rH.X)({},y),{children:(0,rq.jsx)(S,(0,rH.X)({},y))}))})})}function uj(e){let t=(0,rR.mm)(t=>{var r;return`${(null==(r=t.selectedItem)?void 0:r.type)||"root"}.${e.name}`}),r=e.field,{expanded:n,toggleExpanded:o}=cI({fieldGroupKey:t,defaultExpanded:"object"===r.type?r.defaultExpanded:void 0}),i=(0,rH.X)({},e);return"object"===r.type&&(i.expanded=n,i.onToggle=o),(0,rq.jsx)(uz,(0,rH.X)({},i))}function uE(e){var{value:t}=e,r=(0,rH.H)(e,["value"]);let n=(0,rb.useMemo)(()=>e=>(0,rq.jsx)("div",(0,rH.s)((0,rH.X)({},e),{className:uw({readOnly:r.readOnly})})),[r.readOnly]),o=cO(),i=r.field,{expanded:a,toggleExpanded:l,unsetExpanded:s}=cI({fieldGroupKey:r.id,defaultExpanded:"object"===i.type?i.defaultExpanded:void 0});(0,rb.useEffect)(()=>()=>s(),[s,r.id]);let c=(0,rb.useCallback)(e=>{r.id&&(o.setState({[r.id]:e}),r.onChange(e))},[o,r.onChange,r.id]);(0,rb.useEffect)(()=>{r.id&&o.setState({[r.id]:t})},[r.id,t,o]);let u=(0,rH.s)((0,rH.X)({},r),{onChange:c,Label:n});return"object"===r.field.type&&(u.expanded=a,u.onToggle=l),(0,rq.jsx)(uz,(0,rH.X)({},u))}function uC(e){let t=cy();return"slot"===e.field.type?null:(0,rq.jsx)(cP.Provider,{value:{[t]:e.value},children:(0,rq.jsx)(uE,(0,rH.s)((0,rH.X)({},e),{id:t}))})}(0,rH.$)(),(0,rH.$)();var uM=(e,t)=>!!(e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING),uA=(e,t)=>e.every((r,n)=>0===n||uM(t(e[n-1]),t(r)))?e:[...e].sort((e,r)=>uM(t(e),t(r))?-1:1);(0,rH.$)(),(0,rH.$)();var uP={"Tabs-list":"_Tabs-list_x7mqh_1","Tabs-tab":"_Tabs-tab_x7mqh_14","Tabs-tab--selected":"_Tabs-tab--selected_x7mqh_32"},uO=(0,ry.f)("Tabs",uP),uT=(0,ry.f)("Tabs-tab",uP),uD=(0,rb.createContext)(null),uL=({value:e,onChange:t,children:r})=>{var n;let o=cy(),[i,a]=(0,rb.useState)([]),l=(0,rb.useRef)([]),s=(0,rb.useRef)(null),c=(0,rb.useCallback)(e=>(l.current=[...l.current,e],a(t=>uA([...t,e],e=>e.marker)),()=>{l.current=l.current.filter(t=>t!==e),a(t=>t.filter(t=>t!==e))}),[]),u=i.length>1;(0,rb.useLayoutEffect)(()=>{if(!u||!s.current)return;let e=new MutationObserver(e=>{e.some(e=>Array.from(e.addedNodes).some(e=>{var t,r,n,o;return t="data-puck-tab-marker",e instanceof(null!=(o=null==(n=null==(r=e.ownerDocument)?void 0:r.defaultView)?void 0:n.Element)?o:Element)&&(e.matches(`[${t}]`)||!!e.querySelector(`[${t}]`))}))&&(0,lw.flushSync)(()=>a(e=>uA(e,e=>e.marker)))});return e.observe(s.current,{childList:!0,subtree:!0}),()=>e.disconnect()},[u]);let d=Math.max(i.findIndex(t=>t.value===e),0),p=null==(n=i[d])?void 0:n.value;(0,rb.useLayoutEffect)(()=>{let r=l.current;0===r.length||r.some(t=>t.value===e)||t(uA(r,e=>e.marker)[0].value,{reason:"missing"})},[i,e,t]),(0,rb.useEffect)(()=>{let e=i.map(e=>e.value);new Set(e).size!==e.length&&console.warn("Each `FieldTab` needs a unique `value`, which defaults to its `label`")},[i]);let h=e=>t(e,{reason:"selected"}),f=(0,rb.useMemo)(()=>({selected:p,register:c}),[p,c]),v=i.length>0,g=`${o}-panel`,m=e=>`${o}-tab-${e}`;return(0,rq.jsxs)(uD.Provider,{value:f,children:[v&&(0,rq.jsx)("div",{role:"tablist","data-puck-tablist":!0,className:uO("list"),onKeyDown:e=>{var t;let r=i.length,n={ArrowRight:(d+1)%r,ArrowLeft:(d-1+r)%r,Home:0,End:r-1}[e.key];void 0!==n&&(e.preventDefault(),h(i[n].value),null==(t=e.currentTarget.querySelectorAll('[role="tab"]')[n])||t.focus())},children:i.map((e,t)=>{let r=t===d;return(0,rq.jsx)("button",{id:m(t),type:"button",role:"tab","aria-selected":r,"aria-controls":g,tabIndex:r?0:-1,className:uT({selected:r}),onClick:()=>h(e.value),children:e.label},e.value)})}),(0,rq.jsx)("div",{ref:s,id:g,role:v?"tabpanel":void 0,"aria-labelledby":v?m(d):void 0,"data-puck-tabpanel":!0,children:r})]})};function uF(e){let t={x:0,y:0},r=e;for(;r&&r!==document.documentElement;){let e=r.parentElement;e&&(t.x+=e.scrollLeft,t.y+=e.scrollTop),r=e}return t}(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var u$=(e,t=[])=>{let r=(0,rR.jG)();return(0,rb.useCallback)(()=>{let t=()=>{},n=r=>{r?e(!1):(setTimeout(()=>{e(!0)},0),t&&t())},o=r.getState().state.ui.isDragging;return n(o),o&&(t=r.subscribe(e=>e.state.ui.isDragging,e=>{n(e)})),t},[r,...t])};function uB(e,t){e.forEach(e=>{"function"==typeof e?e(t):e&&"object"==typeof e&&"current"in e&&(e.current=t)})}(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var uN=(0,rb.createContext)(null),uR=(0,rb.createContext)((0,rU.f)(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,previewIndex:{},enabledIndex:{},hoveringComponent:null,draggingFromHandle:!1,staticDrag:!1,registerRootVirtualizer:()=>{},unregisterRootVirtualizer:()=>{},scrollToComponent:()=>!1}))),uW=({children:e,store:t})=>(0,rq.jsx)(uR.Provider,{value:t,children:e}),uH=({children:e,value:t})=>{let r=(0,rR.mm)(e=>e.dispatch),n=(0,rb.useCallback)(e=>{r({type:"registerZone",zone:e})},[r]),o=(0,rb.useMemo)(()=>(0,rH.X)({registerZone:n},t),[t]);return(0,rq.jsx)(rq.Fragment,{children:o&&(0,rq.jsx)(uN.Provider,{value:o,children:e})})};(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var uq=()=>{if("u"<typeof window)return;let e=document.querySelector("#preview-frame");return(null==e?void 0:e.tagName)==="IFRAME"?e.contentDocument||document:(null==e?void 0:e.ownerDocument)||document};(0,rH.$)(),(0,rH.$)();var uX=e=>"u">typeof CSS&&"function"==typeof CSS.escape?CSS.escape(e):e,uV=e=>`[data-puck-component="${uX(e)}"]`,uU=e=>`[data-puck-dropzone="${uX(e)}"]`,uG="data-puck-drag-handle",uZ=`[${uG}]`,uY={duration:250,easing:"ease"},uK=e=>{var t,r;return null!=(r=null==(t=e.defaultView)?void 0:t.matchMedia("(prefers-reduced-motion: reduce)").matches)&&r},uJ=(e,{zones:t,itemId:r,targetZone:n,getExpectedOrder:o,initialExpectedOrder:i=[]},a)=>{let l=new Set(i),s=0,c=()=>{var i;let u=e.querySelector(uU(n)),d=o(),p=null!=r?r:d.find(e=>!l.has(e)),h=p&&null!=(i=null==u?void 0:u.querySelector(`:scope > ${uV(p)}:not([data-dnd-dragging]):not([data-dnd-placeholder])`))?i:null,f=u?Array.from(u.querySelectorAll(":scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])")).map(e=>e.getAttribute("data-puck-component")):[],v=new Set(f),g=d.filter(e=>v.has(e)),m=f.length===g.length&&f.every((e,t)=>e===g[t]),b=t.every(t=>t===n||!p||!e.querySelector(`${uU(t)} > ${uV(p)}`));if((!h||!m||!b)&&s<10){s++,requestAnimationFrame(c);return}a(h)};requestAnimationFrame(c)};(0,rH.$)();var uQ=(e,t)=>{var r,n;return null!=(n=null==(r=e.indexes.zones[t])?void 0:r.contentIds)?n:[]},u0=(e,t)=>{let r=(0,rR.jG)();return(0,rb.useCallback)(n=>{var o,i,a,l,s;let c,u=Object.values(null!=(o=e.getState().previewIndex)?o:{}),d=t?u.find(e=>(null==e?void 0:e.props.id)===t&&!e.ghost):u.find(e=>(null==e?void 0:e.type)==="insert"),p=t?(null==d?void 0:d.linePlaceholder)||(null==d?void 0:d.type)==="insert":!!d;return i=d&&p?{itemId:"move"===d.type?t:void 0,targetZone:d.zone,getExpectedOrder:()=>uQ(r.getState().state,d.zone)}:void 0,!(null!=(l=null==(c=null==(a=n.source.manager)?void 0:a.dragOperation)?void 0:c.canceled)&&l||(null==(s=null==c?void 0:c.target)?void 0:s.type)==="void")&&i?void(({feedbackElement:e,itemId:t,targetZone:r,getExpectedOrder:n})=>{var o;let i=e.ownerDocument,a=null!=(o=uq())?o:i;if(uK(i))return;let l=e.getBoundingClientRect(),s=n(),c=e.cloneNode(!0);c.removeAttribute("id"),c.removeAttribute("popover"),c.removeAttribute("data-puck-component"),c.removeAttribute("data-puck-dnd"),c.removeAttribute("data-dnd-dragging"),c.setAttribute("inert","true"),Object.assign(c.style,{position:"fixed",left:`${l.left}px`,top:`${l.top}px`,width:`${l.width}px`,height:`${l.height}px`,margin:"0",overflow:"hidden",pointerEvents:"none",transform:"none",transition:"none",translate:"none",zIndex:"2147483647"});let u=a.createElement("style");u.textContent=`
    ${t?`${uV(t)} { visibility: hidden !important; }`:""}
    [data-puck-overlay] { opacity: 0 !important; }
  `,a.head.appendChild(u),i.body.appendChild(c);let d=()=>{c.remove(),u.remove()};uJ(a,{zones:[r],itemId:t,targetZone:r,getExpectedOrder:n,initialExpectedOrder:s},e=>{if(!e)return void d();let r=e.getAttribute("data-puck-component");!t&&r&&(u.textContent+=`
          ${uV(r)} { visibility: hidden !important; }
        `);let n=((e,t)=>{var r,n;let o=e.getBoundingClientRect();if(e.ownerDocument===t)return o;let i=((e,t)=>{var r,n;let o={x:0,y:0,scaleX:1,scaleY:1},i=null==(r=e.ownerDocument.defaultView)?void 0:r.frameElement;for(;i&&i!==t;){let e=i.getBoundingClientRect(),t=i.offsetWidth?e.width/i.offsetWidth:1,r=i.offsetHeight?e.height/i.offsetHeight:1;o.x+=e.left,o.y+=e.top,o.scaleX*=t,o.scaleY*=r,i=null==(n=i.ownerDocument.defaultView)?void 0:n.frameElement}return o})(e,null!=(n=null==(r=t.defaultView)?void 0:r.frameElement)?n:null);return{left:o.left*i.scaleX+i.x,top:o.top*i.scaleY+i.y,width:o.width*i.scaleX,height:o.height*i.scaleY}})(e,i);c.animate({left:[`${l.left}px`,`${n.left}px`],top:[`${l.top}px`,`${n.top}px`],width:[`${l.width}px`,`${n.width}px`],height:[`${l.height}px`,`${n.height}px`]},(0,rH.s)((0,rH.X)({},uY),{fill:"forwards"})).finished.catch(()=>void 0).then(d)})})((0,rH.s)((0,rH.X)({},i),{feedbackElement:n.feedbackElement})):(({element:e,feedbackElement:t,placeholder:r,translate:n})=>{var o;if(uK(t.ownerDocument))return;let i=null!=r?r:e,a={frameTransform:t.ownerDocument===i.ownerDocument?null:void 0},l=new ar(t,a),s=new ar(i,a),c=null!=(o=i0(iZ(t).translate))?o:n,u={x:c.x-(l.center.x-s.center.x),y:c.y-(l.center.y-s.center.y)};return t.setAttribute("data-dnd-dropping",""),t.animate({translate:[`${c.x}px ${c.y}px 0`,`${u.x}px ${u.y}px 0`]},uY).finished.catch(()=>void 0).then(()=>{t.removeAttribute("data-dnd-dropping")})})(n)},[r,e,t])};(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var u1=(0,ry.f)("DraggableComponent",{DraggableComponent:"_DraggableComponent_ckmoo_1","DraggableComponent-overlayWrapper":"_DraggableComponent-overlayWrapper_ckmoo_19","DraggableComponent-overlay":"_DraggableComponent-overlay_ckmoo_19","DraggableComponent-loadingOverlay":"_DraggableComponent-loadingOverlay_ckmoo_51","DraggableComponent--hover":"_DraggableComponent--hover_ckmoo_67","DraggableComponent--isSelected":"_DraggableComponent--isSelected_ckmoo_85","DraggableComponent-actionsOverlay":"_DraggableComponent-actionsOverlay_ckmoo_102","DraggableComponent-actions":"_DraggableComponent-actions_ckmoo_102","DraggableComponent-actionsAction":"_DraggableComponent-actionsAction_ckmoo_124"}),u2=({label:e,children:t,parentAction:r,dragHandle:n})=>(0,rq.jsxs)(rR.iu,{children:[(0,rq.jsxs)(rR.iu.Group,{children:[r,e&&(0,rq.jsx)(rR.iu.Label,{label:e})]}),(0,rq.jsx)(rR.iu.Group,{children:t}),n&&(0,rq.jsx)(rR.iu.Group,{children:n})]}),u4=({children:e})=>(0,rq.jsx)(rq.Fragment,{children:e}),u3=({children:e,depth:t,componentType:r,id:n,index:o,zoneCompound:i,isLoading:a=!1,isSelected:l=!1,debug:s,label:c,autoDragAxis:u,userDragAxis:d,inDroppableZone:p=!0,itemRef:h})=>{let f=(0,rR.mm)(e=>{var t;return(null==(t=e.selectedItem)?void 0:t.props.id)===n?e.zoomConfig.zoom:1}),v=(0,rR.mm)(e=>e._experimentalFullScreenCanvas),g=(0,rR.mm)(e=>e.overrides),m=(0,rR.mm)(e=>{var t,r;return null!=(r=null==(t=e.dnd)?void 0:t.enableDragHandle)&&r}),b=(0,rR.mm)(e=>e.dispatch),_=(0,rR.mm)(e=>e.iframe),k=(0,rb.useRef)(0),x=(0,rb.useContext)(uN),[y,w]=(0,rb.useState)({}),I=(0,rb.useCallback)((e,t)=>{var r;null==(r=null==x?void 0:x.registerLocalZone)||r.call(x,e,t),w(r=>(0,rH.s)((0,rH.X)({},r),{[e]:t}))},[w]),S=(0,rb.useCallback)(e=>{var t;null==(t=null==x?void 0:x.unregisterLocalZone)||t.call(x,e),w(t=>{let r=(0,rH.X)({},t);return delete r[e],r})},[w]),z=Object.values(y).filter(Boolean).length>0,j=(0,rR.mm)(rV(e=>{var t;return null==(t=e.state.indexes.nodes[n])?void 0:t.path})),E=(0,rR.mm)(rV(e=>{let t=(0,rW.n)({index:o,zone:i},e.state);return e.permissions.getPermissions({item:t})})),C=(0,rb.useContext)(uR),M=(0,rR.jG)(),[A,P]=(0,rb.useState)(d||u),O=(0,rb.useMemo)(()=>cY(A,.05,()=>C.getState().staticDrag||C.getState().draggingFromHandle),[A,C]),T=(0,rb.useRef)(null),D=(0,rb.useCallback)(()=>{var e,t;if(!T.current)return;let r=T.current,n=r.getBoundingClientRect(),o=_.enabled?null:r.closest("[data-puck-preview]"),i=(e=>{let t=e;for(;t&&t!==document.documentElement;){if("fixed"===getComputedStyle(t).position)return!0;t=t.parentElement}return!1})(r),a=null==o?void 0:o.getBoundingClientRect(),l=o?uF(o):{x:0,y:0},s=i?{x:0,y:0}:uF(r),c=i?{x:0,y:0}:{x:s.x-l.x-(null!=(e=null==a?void 0:a.left)?e:0),y:s.y-l.y-(null!=(t=null==a?void 0:a.top)?t:0)};return{left:`${n.left+c.x}px`,top:`${n.top+c.y}px`,height:`${n.height}px`,width:`${n.width}px`,position:i?"fixed":void 0}},[_.enabled]),L=u0(C,n),F=cA(uR,e=>{var t;return e.draggingFromHandle&&(null==(t=e.draggedItem)?void 0:t.id)===n}),{handleRef:$,assignHandleRef:B,overlayRef:N}=(({componentRef:e,getComponentStyle:t,draggingFromHandle:r})=>{let n=(0,rb.useRef)(null),o=(0,rb.useRef)(null),i=(0,rb.useCallback)(e=>{var t;null==(t=o.current)||t.removeAttribute(uG),o.current=e,null==e||e.setAttribute(uG,"")},[]);return(0,rb.useEffect)(()=>{if(!r)return;let o=null==e?void 0:e.current,i=null==o?void 0:o.ownerDocument.defaultView;if(!o||!i)return;let a=()=>{let e=n.current;if(o.hasAttribute("data-dnd-dragging")&&e){let t=o.getBoundingClientRect();Object.assign(e.style,{left:`${t.left}px`,top:`${t.top}px`,height:`${t.height}px`,width:`${t.width}px`,position:"fixed"}),iN(e)&&(e.setAttribute("popover","manual"),iR(e))}},l=new i.MutationObserver(()=>{a()});return l.observe(o,{attributes:!0,attributeFilter:["style","data-dnd-dropping"]}),a(),()=>{var e;l.disconnect();let r=n.current,o=t();if(r){try{iN(r)&&r.isConnected&&r.hasAttribute("popover")&&r.matches(":popover-open")&&r.hidePopover()}catch(e){}r.removeAttribute("popover")}r&&o&&(Object.assign(r.style,o),r.style.position=null!=(e=o.position)?e:"")}},[t,r,e.current]),{handleRef:o,assignHandleRef:i,overlayRef:n}})({componentRef:T,getComponentStyle:D,draggingFromHandle:F}),{ref:R,isDragging:W,sortable:H}=sG({id:n,index:o,handle:$,group:i,type:"component",data:{areaId:null==x?void 0:x.areaId,zone:i,index:o,componentType:r,containsActiveZone:z,depth:t,path:j||[],inDroppableZone:p},collisionPriority:t,collisionDetector:O,transition:{duration:200,easing:"cubic-bezier(0.2, 0, 0, 1)"},plugins:e=>[...e,a2.configure({feedback:"clone",dropAnimation:L})]}),q=(0,rb.useCallback)(e=>{R(e),T.current!==e&&(T.current=e,X(e=>e+1),h&&uB([h],e))},[h,R]);(0,rb.useEffect)(()=>{let e=C.getState().enabledIndex[i];H.droppable.disabled=!e,H.draggable.disabled=!E.drag;let t=C.subscribe(e=>{H.droppable.disabled=!e.enabledIndex[i]});return T.current&&!E.drag?(T.current.setAttribute("data-puck-disabled",""),()=>{var e;null==(e=T.current)||e.removeAttribute("data-puck-disabled"),t()}):t},[E.drag,i]);let[,X]=(0,rb.useState)(0),[V,U]=(0,rb.useState)();(0,rb.useEffect)(()=>{var e,t,r;U(_.enabled?null==(e=T.current)?void 0:e.ownerDocument.body:null!=(r=null==(t=T.current)?void 0:t.closest("[data-puck-preview]"))?r:document.body)},[_.enabled]);let[G,Z]=(0,rb.useState)(),Y=(0,rb.useRef)(null),K=(0,rb.useRef)(null),J=(0,rb.useCallback)(()=>{Z(D()),h&&uB([h],T.current)},[D,h]),Q=(0,rb.useCallback)(()=>{null==K.current&&(K.current=requestAnimationFrame(()=>{K.current=null,J()}))},[J]);(0,rb.useEffect)(()=>()=>{null!=K.current&&(cancelAnimationFrame(K.current),K.current=null)},[]),(0,rb.useEffect)(()=>{if(T.current){let e=new ResizeObserver(()=>{Q()});return e.observe(T.current),()=>{e.disconnect()}}},[Q,h]);let ee=(0,rR.mm)(e=>e.nodes.registerNode),et=(0,rR.mm)(e=>e.nodes.unregisterNode),er=(0,rb.useCallback)(()=>{ev(!1)},[]),en=(0,rb.useCallback)(()=>{ev(!0)},[]),eo=(0,rb.useRef)({sync:()=>null,hideOverlay:()=>null,showOverlay:()=>null});(0,rb.useLayoutEffect)(()=>{eo.current.sync=J,eo.current.hideOverlay=er,eo.current.showOverlay=en},[er,en,J]),(0,rb.useEffect)(()=>(ee(n,eo.current),()=>{et(n)}),[n,ee,et]);let ei=(0,rb.useMemo)(()=>g.actionBar||u2,[g.actionBar]),ea=(0,rb.useMemo)(()=>g.componentOverlay||u4,[g.componentOverlay]),el=(0,rb.useCallback)(e=>{C.getState().draggedItem||(e.target.closest("[data-puck-overlay-portal]")||e.stopPropagation(),v?b({type:"setUi",ui:{itemSelector:l?null:{index:o,zone:i}}}):b({type:"setUi",ui:{itemSelector:{index:o,zone:i}}}))},[o,i,n,l,v]),es=(0,rb.useCallback)(()=>{let{nodes:e,zones:t}=M.getState().state.indexes,r=e[n],o=(null==r?void 0:r.parentId)?e[null==r?void 0:r.parentId]:null;if(!o||!r.parentId)return;let i=`${o.parentId}:${o.zone}`,a=t[i].contentIds.indexOf(r.parentId);b({type:"setUi",ui:{itemSelector:{zone:i,index:a}}})},[x,j]),ec=(0,rb.useCallback)(()=>{b({type:"duplicate",sourceIndex:o,sourceZone:i})},[o,i]),eu=(0,rb.useCallback)(()=>{b({type:"remove",index:o,zone:i})},[o,i]),[ed,ep]=(0,rb.useState)(!1),eh=cA(uR,e=>e.hoveringComponent===n);(0,rb.useEffect)(()=>{if(!T.current)return;let e=T.current,t=e=>{C.getState().draggedItem?W?ep(!0):ep(!1):ep(!0),e.stopPropagation()},r=e=>{e.stopPropagation(),ep(!1)};return e.setAttribute("data-puck-component",n),e.setAttribute("data-puck-dnd",n),e.style.position="relative",e.addEventListener("click",el),e.addEventListener("mouseover",t),e.addEventListener("mouseout",r),()=>{e.removeAttribute("data-puck-component"),e.removeAttribute("data-puck-dnd"),e.removeEventListener("click",el),e.removeEventListener("mouseover",t),e.removeEventListener("mouseout",r)}},[T.current,el,z,i,n,W,p]);let[ef,ev]=(0,rb.useState)(!1),[eg,em]=(0,rb.useState)(!0),[eb,e_]=(0,rb.useTransition)();(0,rb.useEffect)(()=>{e_(()=>{ed||eh||l?(Q(),ev(!0),ex(!1)):ev(!1)})},[ed,eh,l,_]);let[ek,ex]=(0,rb.useState)(!1),ey=u$(e=>{e?e_(()=>{J(),em(!0)}):em(!1)});(0,rb.useEffect)(()=>{W&&ex(!0)},[W]),(0,rb.useEffect)(()=>{if(ek)return ey()},[ek,ey]),(0,rb.useEffect)(()=>{if(!eg||!(l||W))return;let e=T.current;if(!e)return;let t=e.ownerDocument,r=t.defaultView;if(!r)return;k.current=0,Q();let n=()=>Q(),o=()=>Q();t.addEventListener("scroll",n,!0),r.addEventListener("resize",o);let i=0,a=e=>{if(e-k.current>=100){k.current=e;let t=T.current;if(t){let e=t.getBoundingClientRect(),r=Y.current;(!r||Math.abs(e.x-r.x)>.5||Math.abs(e.y-r.y)>.5||Math.abs(e.width-r.width)>.5||Math.abs(e.height-r.height)>.5)&&(Y.current=e,Q())}}i=requestAnimationFrame(a)};return i=requestAnimationFrame(a),()=>{t.removeEventListener("scroll",n,!0),r.removeEventListener("resize",o),cancelAnimationFrame(i)}},[eg,l,W,Q]);let ew=(0,rb.useCallback)(e=>{if(e&&e.ownerDocument.defaultView){let t=e.getBoundingClientRect(),r=t.x<0,n=t.y;r&&(e.style.transformOrigin="left top",e.style.left="0px"),n<0&&(e.style.top="12px",r||(e.style.transformOrigin="right top"))}},[f]),eI=(0,rb.useRef)(null);(0,rb.useEffect)(()=>{ew(eI.current)},[eI.current,ew]),(0,rb.useEffect)(()=>{if(d)return void P(d);if(T.current){let e=window.getComputedStyle(T.current);if("inline"===e.display||"inline-block"===e.display)return void P("x")}P(u)},[T,d,u]);let eS=(0,rR.mP)("action-selectparent"),ez=(0,rR.mP)("action-drag"),ej=(0,rR.mP)("action-duplicate"),eE=(0,rR.mP)("action-delete"),eC=(0,rb.useMemo)(()=>(null==x?void 0:x.areaId)&&(null==x?void 0:x.areaId)!=="root"&&(0,rq.jsx)(rR.iu.Action,{onClick:es,label:eS,children:(0,rq.jsx)(rR.X0,{size:16})}),[null==x?void 0:x.areaId,eS]),eM=(0,rb.useMemo)(()=>m&&E.drag?(0,rq.jsx)(rR.iu.DragHandle,{ref:B,label:ez}):void 0,[m,E.drag,B,ez]),eA=(0,rb.useMemo)(()=>m&&E.drag?B:void 0,[m,E.drag,B]),eP=(0,rb.useMemo)(()=>(0,rH.s)((0,rH.X)({},x),{areaId:n,zoneCompound:i,index:o,depth:t+1,registerLocalZone:I,unregisterLocalZone:S}),[x,n,i,o,t,I,S]),eO=(0,rR.mm)(e=>{var t;return(null==(t=e.currentRichText)?void 0:t.inlineComponentId)===n?e.currentRichText:null}),eT=E.duplicate||E.delete;return(0,rq.jsxs)(uH,{value:eP,children:[(eg&&ef||F)&&(0,lw.createPortal)((0,rq.jsxs)("div",{className:`${u1({isSelected:l||F,hover:ed||eh})} notranslate`,style:(0,rH.X)({},G),"data-puck-overlay":!0,translate:"no",ref:N,children:[!F&&(0,rq.jsxs)(rq.Fragment,{children:[s,a&&(0,rq.jsx)("div",{className:u1("loadingOverlay"),children:(0,rq.jsx)(rR.cD,{})})]}),(0,rq.jsx)("div",{className:u1("actionsOverlay"),style:{top:52/f,pointerEvents:F?"none":void 0},children:(0,rq.jsx)("div",{className:u1("actions"),style:{transform:`scale(${1/f}`,top:-44/f,right:0,paddingLeft:8,paddingRight:8},ref:eI,children:(0,rq.jsxs)(ei,{parentAction:eC,label:c,dragHandle:eM,dragHandleRef:eA,children:[eO&&(0,rq.jsxs)(rq.Fragment,{children:[(0,rq.jsx)(r_.S,{editor:eO.editor,field:eO.field,inline:!0,readOnly:!1}),eT&&(0,rq.jsx)(rR.iu.Separator,{})]}),E.duplicate&&(0,rq.jsx)(rR.iu.Action,{onClick:ec,label:ej,children:(0,rq.jsx)(rR._0,{className:u1("actionsAction")})}),E.delete&&(0,rq.jsx)(rR.iu.Action,{onClick:eu,label:eE,children:(0,rq.jsx)(rR.Me,{className:u1("actionsAction")})})]})})}),!F&&(0,rq.jsx)("div",{className:u1("overlayWrapper"),children:(0,rq.jsx)(ea,{componentId:n,componentType:r,hover:ed,isSelected:l,children:(0,rq.jsx)("div",{className:u1("overlay")})})})]}),V||document.body),e(q)]})};(0,rH.$)();var u5={DropZone:"_DropZone_wc2ks_1","DropZone--hasChildren":"_DropZone--hasChildren_wc2ks_11","DropZone--isAreaSelected":"_DropZone--isAreaSelected_wc2ks_24","DropZone--hoveringOverArea":"_DropZone--hoveringOverArea_wc2ks_25","DropZone--isRootZone":"_DropZone--isRootZone_wc2ks_25","DropZone-item":"_DropZone-item_wc2ks_39","DropZone-linePlaceholder":"_DropZone-linePlaceholder_wc2ks_43","DropZone-hitbox":"_DropZone-hitbox_wc2ks_55","DropZone--isEnabled":"_DropZone--isEnabled_wc2ks_63","DropZone--isAnimating":"_DropZone--isAnimating_wc2ks_74"};(0,rH.$)();var u6=(e,{allow:t,disallow:r})=>{if(!e)return!0;let n=new Set(t),o=new Set(r);return r?(o.has(e)&&n.has(e)&&o.delete(e),!o.has(e)):!t||n.has(e)};(0,rH.$)(),(0,rH.$)();var u8={Drawer:"_Drawer_1n90m_1","Drawer-draggable":"_Drawer-draggable_1n90m_8","Drawer-draggableBg":"_Drawer-draggableBg_1n90m_12","DrawerItem-draggable":"_DrawerItem-draggable_1n90m_22","DrawerItem--disabled":"_DrawerItem--disabled_1n90m_38",DrawerItem:"_DrawerItem_1n90m_22","Drawer--isDraggingFrom":"_Drawer--isDraggingFrom_1n90m_48","DrawerItem-name":"_DrawerItem-name_1n90m_72"};(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var u9=class{constructor(e,t){var r;this.scaleFactor=1,this.frameEl=null,this.frameRect=null,this.target=e,this.original=t,this.frameEl=document.querySelector("iframe#preview-frame"),this.frameEl&&(this.frameRect=this.frameEl.getBoundingClientRect(),this.scaleFactor=this.frameRect.width/((null==(r=this.frameEl.contentWindow)?void 0:r.innerWidth)||1))}get x(){return this.original.x}get y(){return this.original.y}get global(){return document!==this.target.ownerDocument&&this.frameRect?{x:this.x*this.scaleFactor+this.frameRect.left,y:this.y*this.scaleFactor+this.frameRect.top}:this.original}get frame(){return document===this.target.ownerDocument&&this.frameRect?{x:(this.x-this.frameRect.left)/this.scaleFactor,y:(this.y-this.frameRect.top)/this.scaleFactor}:this.original}};(0,rH.$)();var u7="u">typeof PointerEvent?PointerEvent:Event,de=class extends u7{constructor(e,t){super(e,t),this._originalTarget=null,this.originalTarget=t.originalTarget}set originalTarget(e){this._originalTarget=e}get originalTarget(){return this._originalTarget}};(0,rH.$)(),(0,rH.$)();var dt=(e,{isDraggingBetweenSlots:t=!1,isNewComponent:r=!1,isDraggingFromHandle:n=!1}={})=>"auto"===e?t||r||n?"static":"fluid":e;(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var dr=(e,t)=>{let r=e.indexes.nodes[t];if(!r||"root"===r.data.type||"root"===t)return;let n=`${r.parentId}:${r.zone}`,o=e.indexes.zones[n].contentIds.indexOf(t);return{zone:n,index:o}};function dn(e,t,r="force",n=!1,o){return(0,rH._)(this,null,function*(){let i=yield t().resolveComponentData(e,r);if(!i.didChange&&!n)return;if("root"===i.node.type||"root"===i.node.props.id)return void t().dispatch({type:"replaceRoot",root:(0,rR.Kc)(i.node),ui:o});let a=dr(t().state,i.node.props.id);a?t().dispatch({type:"replace",data:(0,rw.f)(i.node),destinationIndex:a.index,destinationZone:a.zone,ui:o}):console.warn(`Warning: Could not find component with id "${e.props.id}" to resolve its data. Component may have been removed or the id is invalid.`)})}(0,rH.$)();var di=(e,t,r,n)=>(0,rH._)(null,null,function*(){var o,i,a;(0,n.getState().dispatch)({type:"move",sourceIndex:t.index,sourceZone:null!=(o=t.zone)?o:rw.i,destinationIndex:r.index,destinationZone:null!=(i=r.zone)?i:rw.i,recordHistory:!1});let l=null==(a=n.getState().state.indexes.nodes[e])?void 0:a.data;l&&(yield dn(l,n.getState,"move"))});function da(e){return e?function e(t){return t?t.getAttribute("dir")||e(t.parentElement):"ltr"}(e):"ltr"}(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var dl=(e,t,r)=>Math.max(t,Math.min(r,e)),ds=(e,t)=>{let r=dl(e.x,Math.min(t.x1,t.x2),Math.max(t.x1,t.x2)),n=dl(e.y,Math.min(t.y1,t.y2),Math.max(t.y1,t.y2));return Math.hypot(e.x-r,e.y-n)};(0,rH.$)();var dc=(e,t,r=t.getComputedStyle(e))=>{let n=r.display,o="rtl"===da(e);if("flex"===n||"inline-flex"===n){let e=r.flexDirection;if(e.startsWith("row")){let t="row-reverse"===e;return{axis:"x",reversed:o?!t:t}}return{axis:"y",reversed:"column-reverse"===e}}if("grid"===n||"inline-grid"===n){let e;return r.gridAutoFlow.startsWith("column")||((e=r.gridTemplateColumns.replace(/\[[^\]]*\]/g," ").trim())&&"none"!==e?e.split(/\s+/).length:0)>1?{axis:"x",reversed:o}:{axis:"y",reversed:!1}}return{axis:"y",reversed:!1}},du=({axis:e,reversed:t})=>{let r="x"===e,n=t?-1:1;return{horizontal:r,reversed:t,forward:n,start:e=>r?t?e.right:e.left:t?e.bottom:e.top,end:e=>r?t?e.left:e.right:t?e.top:e.bottom,isBefore:(e,t)=>n>0?e<=t:e>=t}},dd=(e,t,r)=>{var n,o;let i=e.ownerDocument.defaultView;if(!i)return null;let a=new Map(r.map((e,t)=>[e,t])),l=Array.from(e.querySelectorAll(":scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])")).map(e=>{var t,r;return{index:null!=(r=a.get(null!=(t=e.getAttribute("data-puck-component"))?t:""))?r:-1,el:e}}).filter(e=>-1!==e.index).sort((e,t)=>e.index-t.index).map(({index:e,el:t})=>({index:e,rect:t.getBoundingClientRect()}));if(0===l.length)return 0;let{horizontal:s,reversed:c,start:u,end:d}=du(dc(e,i)),p=(e,t,r,n=[r])=>{let o=1/0,i=-1/0;for(let e of n)o=Math.min(o,s?e.top:e.left),i=Math.max(i,s?e.bottom:e.right);return s?{index:e,x1:t,x2:t,y1:r.top,y2:r.bottom,laneStart:o,laneEnd:i}:{index:e,x1:r.left,x2:r.right,y1:t,y2:t,laneStart:o,laneEnd:i}},h=[],f=(e,t,r)=>p(e,"before"===r?u(t):d(t),t);for(let e=0;e<=l.length;e++){let t=l[e-1],r=l[e];if(r)if(t)if(r.index-t.index>1)h.push(f(t.index+1,t.rect,"after")),h.push(f(r.index,r.rect,"before"));else if(c?d(t.rect)<u(r.rect):d(t.rect)>u(r.rect))h.push(f(r.index,r.rect,"before")),h.push(f(r.index,t.rect,"after"));else{let e=(d(t.rect)+u(r.rect))/2;h.push(p(r.index,e,r.rect,[t.rect,r.rect]))}else h.push(f(r.index,r.rect,"before"));else h.push(f(t.index+1,t.rect,"after"))}let v=s?t.y:t.x,g=null,m=1/0,b=null,_=1/0;for(let e of h){let r=ds(t,e);r<m&&(m=r,g=e),v>=e.laneStart&&v<=e.laneEnd&&r<_&&(_=r,b=e)}return null!=(o=null==(n=null!=b?b:g)?void 0:n.index)?o:null};(0,rH.$)();var dp=(e,t)=>{var r;let n=document.querySelector("iframe#preview-frame");if(!n||e.ownerDocument!==n.contentDocument)return t;let o=n.getBoundingClientRect(),i=o.width/((null==(r=n.contentWindow)?void 0:r.innerWidth)||1);return i>0?{x:(t.x-o.left)/i,y:(t.y-o.top)/i}:t},dh=(0,rb.createContext)({dragListeners:{}}),df=({children:e,disableAutoScroll:t,behavior:r="auto"})=>{let n,o,i,a,l,s,c,u,d,p,h=(0,rR.mm)(e=>e.dispatch),f=(0,rR.mm)(e=>e.instanceId),v=(0,rR.jG)(),g=(0,rb.useRef)(null),m=(n=(0,rb.useRef)(null),(0,rb.useCallback)(e=>{cG.setState({fallbackEnabled:!1});let t=(0,rW.$)();n.current=t,setTimeout(()=>{n.current===t&&(cG.setState({fallbackEnabled:!0}),e.collisionObserver.forceUpdate(!0))},100)},[])),{getIsDraggingFromHandle:b}=(o=(0,rR.mm)(e=>e.status),i=(0,rb.useRef)(!1),(0,rb.useEffect)(()=>{let e=uq();if(!e)return;let t=e=>{var t;let r=e.target;i.current=!!(null==(t=null==r?void 0:r.closest)?void 0:t.call(r,uZ))},r=()=>{i.current=!1},n={capture:!0};return e.addEventListener("pointerdown",t,n),e.addEventListener("pointerup",r,n),e.addEventListener("pointercancel",r,n),()=>{e.removeEventListener("pointerdown",t,n),e.removeEventListener("pointerup",r,n),e.removeEventListener("pointercancel",r,n)}},[o]),{getIsDraggingFromHandle:(0,rb.useCallback)(()=>i.current,[])}),[_]=(0,rb.useState)(()=>{let e=new Map;return(0,rU.f)(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,draggingFromHandle:!1,staticDrag:!1,previewIndex:{},enabledIndex:{},hoveringComponent:null,registerRootVirtualizer:(t,r)=>{e.set(t,r)},unregisterRootVirtualizer:t=>{e.delete(t)},scrollToComponent:t=>{let r=Array.from(e.values());if(r.length>0)for(let e of r){let r=e.resolveIndex(t);r<0||e.virtualizer.scrollToIndex(r,{behavior:"auto",align:"auto"})}else{let e=uq(),r=null==e?void 0:e.querySelector(uV(t));null==r||r.scrollIntoView({behavior:"smooth"})}}}))}),k=(0,rb.useCallback)(e=>{let{zoneDepthIndex:t={},areaDepthIndex:r={}}=_.getState()||{},n=Object.keys(t).length>0,o=Object.keys(r).length>0,i=!1,a=!1;return e.zone&&!t[e.zone]?i=!0:!e.zone&&n&&(i=!0),e.area&&!r[e.area]?a=!0:!e.area&&o&&(a=!0),{zoneChanged:i,areaChanged:a}},[_]),x=(0,rb.useCallback)((e,t)=>{let{zoneChanged:r,areaChanged:n}=k(e);(r||n)&&(_.setState({zoneDepthIndex:e.zone?{[e.zone]:!0}:{},areaDepthIndex:e.area?{[e.area]:!0}:{}}),m(t),setTimeout(()=>{t.collisionObserver.forceUpdate(!0)},50),g.current=null)},[_]),y=(0,sY.s)(x,100),w=()=>{y.cancel(),g.current=null};(0,rb.useEffect)(()=>{},[]);let[I]=(0,rb.useState)(()=>[...t?lb.filter(e=>e!==lt):lb,(({onChange:e},t)=>class extends oF{constructor(r,n){if(super(r),"u"<typeof window)return;this.registerEffect(()=>{var n;let o,i,a=(n=n=>{var o;let i=(o=n instanceof de&&n.originalTarget||n.target)?o.nodeType===Node.DOCUMENT_NODE?o.documentElement:o.ownerDocument?o:null:null;if(!i)return;let a=new u9(i,{x:n.clientX,y:n.clientY});document.elementsFromPoint(a.global.x,a.global.y).some(e=>e.id===t)&&e(((e,t)=>{var r;let n=((e,t)=>{let r=[],n=e.target.ownerDocument.elementsFromPoint(e.x,e.y),o=n.find(e=>e.getAttribute("data-puck-preview")),i=n.find(e=>e.getAttribute("data-puck-drawer"));if(i&&(n=[i]),o){let t=uq();t&&(n=t.elementsFromPoint(e.frame.x,e.frame.y))}if(n)for(let o=0;o<n.length;o++){let i=n[o],a=i.getAttribute("data-puck-dropzone"),l=i.getAttribute("data-puck-dnd"),s=i.hasAttribute("data-puck-dnd-void");if((a||l)&&!s){let t=i.getBoundingClientRect(),r={left:t.left+6,right:t.right-6,top:t.top+6,bottom:t.bottom-6};if(e.frame.x<r.left||e.frame.x>r.right||e.frame.y>r.bottom||e.frame.y<r.top)continue}if(a){let e=t.registry.droppables.get(a);e&&r.push(e)}if(l){let e=t.registry.droppables.get(l);e&&r.push(e)}}return r})(e,t);if(n.length>0){let e=n.sort((e,t)=>{let r=e.data,n=t.data;return r.depth>n.depth?1:n.depth>r.depth?-1:0}),o=t.dragOperation.source,i=e.findIndex(e=>e.id===(null==o?void 0:o.id)),a=null==o?void 0:o.id,l=[...e];a&&i>-1&&l.splice(i,1),(l=l.filter(e=>{let t=e.data;if(a&&i>-1&&t.path.indexOf(a)>-1)return!1;if("dropzone"===e.type){let t=e.data;if(!t.isDroppableTarget||t.areaId===a)return!1}else if("component"===e.type&&!e.data.inDroppableZone)return!1;return!0})).reverse();let s=l[0];if(!s)return{zone:null,area:null};let c=s.data,u="containsActiveZone"in c;return{zone:(e=>{let t=null==e?void 0:e.id;if(!e)return null;if("component"===e.type){let r=e.data;t=r.containsActiveZone?null:r.zone}else if("void"===e.type)return"void";return t})(s),area:u&&c.containsActiveZone?l[0].id:null==(r=l[0])?void 0:r.data.areaId}}return{zone:rw.i,area:rw.U}})(a,r),r)},i=0,function(...e){let t=performance.now(),r=this;if(t-i>=50)n.apply(r,e),i=t;else{let a;null==o||o(),a=setTimeout(()=>{n.apply(r,e),i=performance.now()},50-(t-i)),o=()=>clearTimeout(a)}}),l=e=>{a(e)};return document.body.addEventListener("pointermove",l,{capture:!0}),()=>{document.body.removeEventListener("pointermove",l,{capture:!0})}})}})({onChange:(e,t)=>{let r=_.getState(),{zoneChanged:n,areaChanged:o}=k(e),i=t.dragOperation.status.dragging;if(o||n){let t={},r={};e.zone&&(t={[e.zone]:!0}),e.area&&(r={[e.area]:!0}),_.setState({nextZoneDepthIndex:t,nextAreaDepthIndex:r})}if("void"!==e.zone&&(null==r?void 0:r.zoneDepthIndex.void))return void x(e,t);if(o){if(i){let r=g.current;r&&r.area===e.area&&r.zone===e.zone||(w(),y(e,t),g.current=e)}else w(),x(e,t);return}n&&x(e,t),w()}},f)]),S=cW({activatorElements:e=>e.handle&&e.handle!==e.element?[e.element,e.handle]:[e.element],mouse:(e,t)=>cF({event:e,source:t})?[new ld.Distance({value:5})]:void 0}),[z,j]=(0,rb.useState)({}),E=(0,rb.useRef)(null),C=(0,rb.useRef)(void 0),{getTargetIndex:M,setActive:A,startScrollTracking:P,stopScrollTracking:O,update:T}=(a=(0,rR.jG)(),l=(0,rb.useRef)(null),s=(0,rb.useCallback)(e=>{var t;let r=null==(t=uq())?void 0:t.querySelector("[data-puck-entry]");e?null==r||r.setAttribute("data-puck-line-drag","true"):null==r||r.removeAttribute("data-puck-line-drag"),_.setState({staticDrag:e})},[_]),c=(0,rb.useCallback)((e,t)=>{var r;let n=null==(r=uq())?void 0:r.querySelector(uU(e));if(!n)return null;let o=dp(n,t.dragOperation.position.current);return dd(n,o,uQ(a.getState().state,e))},[a]),u=(0,rb.useCallback)(e=>{var t;let{previewIndex:r={}}=_.getState(),n=Object.values(r).find(e=>null==e?void 0:e.linePlaceholder);if(!n)return;let o=null==(t=uq())?void 0:t.querySelector(uU(n.zone));if(!o)return;let i=dp(o,e.dragOperation.position.current),l=o.getBoundingClientRect();if(!(i.x>=l.left&&i.x<=l.right&&i.y>=l.top&&i.y<=l.bottom))return;let s=dd(o,i,uQ(a.getState().state,n.zone));null!==s&&s!==n.index&&_.setState({previewIndex:(0,rH.s)((0,rH.X)({},r),{[n.zone]:(0,rH.s)((0,rH.X)({},n),{index:s})})})},[a,_]),d=(0,rb.useCallback)(()=>{var e;null==(e=l.current)||e.call(l),l.current=null},[]),p=(0,rb.useCallback)(e=>{d();let t=uq();if(!t)return;let r=null,n=()=>{null===r&&(r=requestAnimationFrame(()=>{r=null,u(e)}))};t.addEventListener("scroll",n,{capture:!0,passive:!0}),l.current=()=>{null!==r&&cancelAnimationFrame(r),t.removeEventListener("scroll",n,{capture:!0})}},[d,u]),(0,rb.useEffect)(()=>d,[d]),{getTargetIndex:c,setActive:s,startScrollTracking:p,stopScrollTracking:d,update:u}),D=(0,rb.useMemo)(()=>({mode:"edit",areaId:"root",depth:0}),[]);return(0,rq.jsx)(dh.Provider,{value:{dragListeners:z,setDragListeners:j},children:(0,rq.jsx)(lH,{plugins:I,sensors:S,onDragEnd:(e,t)=>{var r,n;let o;O();let i=null==(r=uq())?void 0:r.querySelector("[data-puck-entry]");null==i||i.removeAttribute("data-puck-dragging");let{source:a,target:l}=e.operation;if(!a){A(!1),_.setState({draggedItem:null,draggingFromHandle:!1});return}let{zone:s,index:c}=a.data,{previewIndex:u={}}=_.getState()||{},d=null!=(n=Object.values(u).find(e=>(null==e?void 0:e.props.id)===a.id&&!e.ghost))?n:null,p=!e.canceled&&(null==l?void 0:l.type)!=="void"&&(null==d?void 0:d.linePlaceholder)?(({zones:e,itemId:t,targetZone:r,getExpectedOrder:n})=>{let o=uq();if(!o||uK(o))return()=>{};let i=Array.from(new Set(e)).map(e=>`${uU(e)} > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`).join(", "),a=()=>{let e=new Map;return o.querySelectorAll(i).forEach(r=>{let n=r.getAttribute("data-puck-component");n&&n!==t&&e.set(n,{el:r,rect:r.getBoundingClientRect()})}),e},l=a(),s=n();return()=>{uJ(o,{zones:e,itemId:t,targetZone:r,getExpectedOrder:n,initialExpectedOrder:s},()=>{a().forEach(({el:e,rect:t},r)=>{var n;let o=null==(n=l.get(r))?void 0:n.rect;if(!o)return;let i=o.x-t.x,a=o.y-t.y;1>Math.abs(i)&&1>Math.abs(a)||e.animate({translate:[`${i}px ${a}px 0`,"0px 0px 0"]},uY)})})}})({zones:C.current?[C.current.zone,d.zone]:[d.zone],itemId:"move"===d.type?d.props.id:void 0,targetZone:d.zone,getExpectedOrder:()=>uQ(v.getState().state,d.zone)}):null;o=nu(()=>{"idle"===a.status&&((()=>{var r,n,o,i,a;if(A(!1),_.setState({draggedItem:null,draggingFromHandle:!1}),e.canceled||(null==l?void 0:l.type)==="void"){_.setState({previewIndex:{}}),null==(r=z.dragend)||r.forEach(r=>{r(e,t)}),h({type:"setUi",ui:{itemSelector:null,isDragging:!1}});return}let u=d&&d.linePlaceholder&&C.current&&d.zone===C.current.zone&&d.index>C.current.index?d.index-1:null!=(n=null==d?void 0:d.index)?n:c;if(d){if(_.setState({previewIndex:{}}),"insert"===d.type){let e,t,r;e=d.componentType,t=d.zone,r=d.index,(0,rH._)(null,null,function*(){let{getState:n}=v,o=(0,rW.$)(e),i={type:"insert",componentType:e,destinationIndex:r,destinationZone:t,id:o},a=n().state,l=(0,rW.q)(a,i,n()),s=n().dispatch;s((0,rH.s)((0,rH.X)({},i),{recordHistory:!0}));let c={index:r,zone:t};s({type:"setUi",ui:{itemSelector:c}});let u=(0,rW.n)(c,l);u&&(yield dn(u,n,"insert"))})}else C.current&&di(d.props.id,C.current,(0,rH.s)((0,rH.X)({},d),{index:u}),v);null==p||p()}let f=(null==(o=C.current)?void 0:o.zone)!==(null==d?void 0:d.zone)||(null==(i=C.current)?void 0:i.index)!==u;h({type:"setUi",ui:{itemSelector:d?{index:u,zone:d.zone}:{index:c,zone:s},isDragging:!1},recordHistory:f}),null==(a=z.dragend)||a.forEach(r=>{r(e,t)})})(),null==o||o())})},onDragMove:(e,t)=>{var r;T(t),null==(r=z.dragmove)||r.forEach(r=>{r(e,t)})},onDragOver:(e,t)=>{var n,o,i,a,l,s;if(e.preventDefault(),!(null==(n=_.getState())?void 0:n.draggedItem))return;w();let{source:c,target:u}=e.operation;if(!u||!c||"void"===u.type)return;let[d]=c.id.split(":"),[p]=u.id.split(":"),h=c.data,f=h.zone,g=h.index,m="",b=0;if("component"===u.type){let e=u.data;m=e.zone;let r=null==(o=t.collisionObserver.collisions[0])?void 0:o.data;b=cJ({position:cK(null==r?void 0:r.direction,da(u.element)),sourceIndex:g,targetIndex:e.index,isSameZone:f===m})}else m=u.id.toString(),b=0;let k=(null==(i=v.getState().state.indexes.nodes[u.id])?void 0:i.path)||[];if(!(p===d||k.find(e=>{let[t]=e.split(":");return t===d}))){if("new"===E.current){let e="static"===dt(r,{isNewComponent:!0});e&&(b=null!=(a=M(m,t))?a:b),A(e),_.setState({previewIndex:{[m]:{componentType:h.componentType,type:"insert",index:b,zone:m,element:c.element,props:{id:c.id.toString()},linePlaceholder:e}}})}else{C.current||(C.current={zone:h.zone,index:h.index});let e=(0,rW.n)(C.current,v.getState().state);if(e){let n=C.current.zone,o=n!==m,i="static"===dt(r,{isDraggingBetweenSlots:o,isDraggingFromHandle:_.getState().draggingFromHandle});i&&(b=null!=(l=M(m,t))?l:b),A(i);let a={[m]:{componentType:h.componentType,type:"move",index:b,zone:m,props:e.props,element:c.element,linePlaceholder:i}};if(i&&o){let t=_.getState().previewIndex[n],r=C.current.index;t&&!t.linePlaceholder&&(r=t.index),a[n]={componentType:h.componentType,type:"move",index:r,zone:n,props:e.props,element:c.element,ghost:!0}}_.setState({previewIndex:a})}}null==(s=z.dragover)||s.forEach(r=>{r(e,t)})}},onDragStart:(e,t)=>{var n;"fluid"!==r&&P(t);let{source:o}=e.operation;if((null==o?void 0:o.type)==="component"){let e=o.data,t={zone:e.zone,index:e.index};C.current=t;let n=(0,rW.n)(t,v.getState().state);if(n){let t="static"===dt(r,{isDraggingFromHandle:_.getState().draggingFromHandle});A(t),_.setState({previewIndex:{[e.zone]:{componentType:e.componentType,type:"move",index:e.index,zone:e.zone,props:n.props,element:o.element,linePlaceholder:t}}})}}null==(n=z.dragstart)||n.forEach(r=>{r(e,t)})},onBeforeDragStart:e=>{var t,r,n,o;E.current=(null==(t=e.operation.source)?void 0:t.type)==="drawer"?"new":"existing",C.current=void 0,_.setState({draggedItem:e.operation.source,draggingFromHandle:b()}),(null==(r=v.getState().selectedItem)?void 0:r.props.id)!==(null==(n=e.operation.source)?void 0:n.id)?h({type:"setUi",ui:{itemSelector:null,isDragging:!0},recordHistory:!1}):h({type:"setUi",ui:{isDragging:!0},recordHistory:!1});let i=null==(o=uq())?void 0:o.querySelector("[data-puck-entry]");null==i||i.setAttribute("data-puck-dragging","true"),A(!1)},children:(0,rq.jsx)(uW,{store:_,children:(0,rq.jsx)(uH,{value:D,children:e})})})})},dv=({children:e,disableAutoScroll:t,behavior:r})=>"LOADING"===(0,rR.mm)(e=>e.status)?e:(0,rq.jsx)(df,{disableAutoScroll:t,behavior:r,children:e}),dg=(0,ry.f)("Drawer",u8),dm=(0,ry.f)("DrawerItem",u8),db=({children:e,name:t,label:r,dragRef:n,isDragDisabled:o})=>{let i=(0,rb.useMemo)(()=>e||(({children:e})=>(0,rq.jsx)("div",{className:dm("default"),children:e})),[e]);return(0,rq.jsx)("div",{className:dm({disabled:o}),ref:n,onMouseDown:e=>e.preventDefault(),"data-testid":n?`drawer-item:${t}`:"","data-puck-drawer-item":!0,children:(0,rq.jsx)(i,{name:t,children:(0,rq.jsx)("div",{className:dm("draggableWrapper"),children:(0,rq.jsxs)("div",{className:dm("draggable"),children:[(0,rq.jsx)("div",{className:dm("name"),children:null!=r?r:t}),(0,rq.jsx)("div",{className:dm("icon"),children:(0,rq.jsx)(cL,{})})]})})})})},d_=({children:e,name:t,label:r,id:n,isDragDisabled:o})=>{let i=u0((0,rb.useContext)(uR)),{ref:a}=function(e){let{disabled:t,data:r,element:n,handle:o,id:i,modifiers:a,sensors:l,plugins:s}=e,c=lX(t=>new lx(lP(l$({},e),lO({register:!1,handle:lI(o),element:lI(n)})),t)),u=lz(c,lV);return lC(i,()=>c.id=i),lM(o,e=>c.handle=e),lM(n,e=>c.element=e),lC(r,()=>r&&(c.data=r)),lC(t,()=>c.disabled=!0===t),lC(l,()=>c.sensors=l),lC(a,()=>c.modifiers=a,void 0,nD),lC(s,()=>c.plugins=s,void 0,nD),lC(e.alignment,()=>c.alignment=e.alignment),{draggable:u,get isDragging(){return u.isDragging},get isDropping(){return u.isDropping},get isDragSource(){return u.isDragSource},handleRef:(0,rb.useCallback)(e=>{c.handle=null!=e?e:void 0},[c]),ref:(0,rb.useCallback)(e=>{var t,r;(e||null==(t=c.element)||!t.isConnected||(null==(r=c.manager)?void 0:r.dragOperation.status.idle))&&(c.element=null!=e?e:void 0)},[c])}}({id:n,data:{componentType:t},disabled:o,type:"drawer",plugins:[a2.configure({dropAnimation:i})]});return(0,rq.jsxs)("div",{className:dg("draggable"),children:[(0,rq.jsx)("div",{className:dg("draggableBg"),children:(0,rq.jsx)(db,{name:t,label:r,children:e})}),(0,rq.jsx)("div",{className:dg("draggableFg"),children:(0,rq.jsx)(db,{name:t,label:r,dragRef:a,isDragDisabled:o,children:e})})]})},dk=({children:e,droppableId:t,direction:r})=>{t&&console.error("Warning: The `droppableId` prop on Drawer is deprecated and no longer required."),r&&console.error("Warning: The `direction` prop on Drawer is deprecated and no longer required to achieve multi-directional dragging.");let n=cy(),{ref:o}=l8({id:n,type:"void",collisionPriority:0});return(0,rq.jsx)("div",{className:dg(),ref:o,"data-puck-dnd":n,"data-puck-drawer":!0,"data-puck-dnd-void":!0,children:e})};dk.Item=({name:e,children:t,id:r,label:n,index:o,isDragDisabled:i})=>{let a=r||e,[l,s]=(0,rb.useState)((0,rW.$)(a));return void 0!==o&&console.error("Warning: The `index` prop on Drawer.Item is deprecated and no longer required."),!function(e,t,r=[]){let{setDragListeners:n}=(0,rb.useContext)(dh);(0,rb.useEffect)(()=>{n&&n(r=>(0,rH.s)((0,rH.X)({},r),{[e]:[...r[e]||[],t]}))},r)}("dragend",()=>{s((0,rW.$)(a))},[a]),(0,rq.jsx)("div",{children:(0,rq.jsx)(d_,{name:e,label:n,id:l,isDragDisabled:i,children:t})},l)},(0,rH.$)();var dx=(e,t)=>e.getState().state.indexes.zones[t].contentIds.length;(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var dy=({componentId:e,zone:t})=>{let r=(0,rR.mm)(e=>e.config),n=(0,rR.mm)(e=>e.metadata),o=(0,rR.mm)(rV(r=>{var n,o;let i=r.state.indexes;return(null!=(o=null==(n=i.zones[`${e}:${t}`])?void 0:n.contentIds)?o:[]).map(e=>i.nodes[e].flatData)}));return(0,rq.jsx)(rF,{content:o,zone:t,config:r,metadata:n})};(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var dw=(e,t={})=>{if(!e)return;let{disableDrag:r=!1,disableDragOnFocus:n=!0}=t,o=e=>{e.stopPropagation()};e.addEventListener("mouseover",o,{capture:!0});let i=()=>{setTimeout(()=>{e.addEventListener("pointerdown",o,{capture:!0})},200)},a=()=>{e.removeEventListener("pointerdown",o,{capture:!0})};return r?e.addEventListener("pointerdown",o,{capture:!0}):n&&(e.addEventListener("focus",i,{capture:!0}),e.addEventListener("blur",a,{capture:!0})),e.setAttribute("data-puck-overlay-portal","true"),()=>{e.removeEventListener("mouseover",o,{capture:!0}),r?e.removeEventListener("pointerdown",o,{capture:!0}):n&&(e.removeEventListener("focus",i,{capture:!0}),e.removeEventListener("blur",a,{capture:!0})),e.removeAttribute("data-puck-overlay-portal")}};(0,rH.$)();var dI=(0,ry.f)("InlineTextField",{InlineTextField:"_InlineTextField_blawx_1"}),dS=(0,rb.memo)(({placeholder:e,propPath:t,componentId:r,value:n,isReadOnly:o,opts:i={}})=>{var a;let l=(0,rb.useRef)(null),s=(0,rR.jG)(),c=null!=(a=i.disableLineBreaks)&&a;(0,rb.useEffect)(()=>{let e=s.getState(),o=e.state.indexes.nodes[r].data;if(!e.getComponentConfig(o.type))throw Error(`InlineTextField Error: No config defined for ${o.type}`);if(l.current){let e=null!=n?n:"";e&&e===l.current.innerText||l.current.replaceChildren(e);let o=dw(l.current),i=e=>(0,rH._)(null,null,function*(){let n=s.getState().state.indexes.nodes[r],o=e.target.innerText;c&&(o=o.replaceAll(/\n/gm,""));let i=ch(n.data.props,t,o);yield dn((0,rH.s)((0,rH.X)({},n.data),{props:i}),s.getState,"replace",!0)});return l.current.addEventListener("input",i),()=>{var e;null==(e=l.current)||e.removeEventListener("input",i),null==o||o()}}},[s,l.current,n,c]);let[u,d]=(0,rb.useState)(!1),[p,h]=(0,rb.useState)(!1);return(0,rq.jsx)("span",{className:dI(),"data-placeholder":e,ref:l,contentEditable:u||p?"plaintext-only":"false",onClick:e=>{e.preventDefault(),e.stopPropagation()},onClickCapture:e=>{e.preventDefault(),e.stopPropagation();let t=dr(s.getState().state,r);s.getState().setUi({itemSelector:t})},onKeyDown:e=>{e.stopPropagation(),(c&&"Enter"===e.key||o)&&e.preventDefault()},onKeyUp:e=>{e.stopPropagation(),e.preventDefault()},onMouseOverCapture:()=>d(!0),onMouseOutCapture:()=>d(!1),onFocus:()=>h(!0),onBlur:()=>h(!1)})});(0,rH.$)();var dz=(0,rb.lazy)(()=>e.A(9530).then(e=>({default:e.Editor}))),dj=(0,rb.lazy)(()=>e.A(19373).then(e=>({default:e.RichTextRender}))),dE=(0,rb.memo)(({value:e,componentId:t,propPath:r,field:n,id:o})=>{let i=(0,rb.useRef)(null),a=(0,rR.jG)();(0,rb.useEffect)(()=>{if(!i.current)return;let e=dw(i.current,{disableDragOnFocus:!0});return()=>null==e?void 0:e()},[i.current]);let l=(0,rb.useCallback)((e,n)=>(0,rH._)(null,null,function*(){let o=a.getState().state.indexes.nodes[t],i=ch(o.data.props,r,e);yield dn((0,rH.s)((0,rH.X)({},o.data),{props:i}),a.getState,"replace",!0,n)}),[a,t,r]),s=(0,rb.useCallback)(e=>{a.setState({currentRichText:{inlineComponentId:t,inline:!0,field:n,editor:e,id:o}})},[n,t]);if(!n.contentEditable)return(0,rq.jsx)(rb.Suspense,{fallback:(0,rq.jsx)(rP,{content:e}),children:(0,rq.jsx)(dj,{content:e,field:n})});let c={content:e,onChange:l,field:n,inline:!0,onFocus:s,id:o,name:r};return(0,rq.jsx)("div",{ref:i,onClick:e=>{e.preventDefault(),e.stopPropagation()},onClickCapture:e=>{e.preventDefault(),e.stopPropagation();let r=dr(a.getState().state,t);a.getState().setUi({itemSelector:r})},children:(0,rq.jsx)(rb.Suspense,{fallback:(0,rq.jsx)(uk,(0,rH.X)({},c)),children:(0,rq.jsx)(dz,(0,rH.X)({},c))})})});dE.displayName="InlineEditorWrapper";var dC=({component:e})=>{let t,r,n,o,i,a=(0,rR.mm)(e=>e.config),l=(0,rR.mm)(e=>e.plugins),s=(0,rR.mm)(e=>e.fieldTransforms),c=e.props.id,u=(0,rR.mm)(e=>{var t;return(null==(t=e.componentState[c])?void 0:t.loadingCount)>0}),d=(0,rR.mm)(rV(e=>{var t;return null==(t=e.state.indexes.nodes[c])?void 0:t.data.readOnly})),p=(0,rb.useMemo)(()=>(0,rH.X)((0,rH.X)((0,rH.X)((0,rH.X)((0,rH.X)({},rM(d$,e=>(0,rq.jsx)(dy,{componentId:c,zone:e.zone}))),{text:({value:e,componentId:t,field:r,propPath:n,isReadOnly:o})=>r.contentEditable?(0,rq.jsx)(dS,{propPath:n,componentId:t,value:e,opts:{disableLineBreaks:!0},isReadOnly:o,placeholder:r.placeholder}):e,textarea:({value:e,componentId:t,field:r,propPath:n,isReadOnly:o})=>r.contentEditable?(0,rq.jsx)(dS,{propPath:n,componentId:t,value:e,isReadOnly:o,placeholder:r.placeholder}):e,custom:({value:e,componentId:t,field:r,propPath:n,isReadOnly:o})=>r.contentEditable&&"string"==typeof e?(0,rq.jsx)(dS,{propPath:n,componentId:t,value:e,isReadOnly:o}):e}),{richtext:({value:e,componentId:t,field:r,propPath:n,isReadOnly:o})=>{let{contentEditable:i=!0,tiptap:a}=r;if(!1===i||o)return(0,rq.jsx)(dj,{content:e,field:r});let l=`${t}_${r.type}_${n}`;return(0,rq.jsx)(dE,{value:e,componentId:t,propPath:n,field:r,id:l},l)}}),l.reduce((e,t)=>(t.fieldTransforms&&Object.keys(t.fieldTransforms).forEach(r=>{e[r]=t.fieldTransforms[r]}),e),{})),s),[l,s,c]);return t=(0,rb.useRef)(null),r=(0,rb.useRef)(null),n=(0,rb.useRef)(e.props),o=(0,rb.useMemo)(()=>rC(p,d,u),[p,d,u]),i=(0,rb.useMemo)(()=>{var i,l,s,c;let u,d="root"===e.type?a.root:null==(i=a.components)?void 0:i[e.type],p=null!=(l=null==d?void 0:d.fields)?l:{},h=t.current!==o,f=!1;if(!r.current||h)for(let t in e.props)(null==(s=p[t])?void 0:s.type)==="slot"&&(f=!0);else for(let t of(u=["id"],new Set([...Object.keys(e.props),...Object.keys(r.current)])))e.props[t]!==r.current[t]&&(u.push(t),(null==(c=p[t])?void 0:c.type)==="slot"&&(f=!0));let v=(0,rw.t)(e,o,a,!1,f,u).props;return r.current=e.props,t.current=o,n.current=u?(0,rH.X)((0,rH.X)({},n.current),v):v,n.current},[a,e,o]),(0,rb.useMemo)(()=>(0,rH.X)((0,rH.X)({},e.props),i),[e.props,i])};(0,rH.$)(),(0,rH.$)();var dM=(0,rb.memo)(({Component:e,componentProps:t})=>(0,rq.jsx)(e,(0,rH.X)({},t)),(e,t)=>{let r=!0;return"puck"in e.componentProps&&"puck"in t.componentProps&&(r=(0,sK.f)(e.componentProps.puck,t.componentProps.puck)),e.Component===t.Component&&function(e,t,r=[]){if(Object.is(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t))return!1;let n=new Set(r),o=Object.keys(e).filter(e=>!n.has(e)),i=Object.keys(t).filter(e=>!n.has(e));if(o.length!==i.length)return!1;for(let r=0;r<o.length;r++){let n=o[r];if(!Object.prototype.hasOwnProperty.call(t,n)||!Object.is(e[n],t[n]))return!1}return!0}(e.componentProps,t.componentProps,["puck"])&&r});(0,rH.$)();var dA=new Map,dP=({contentIds:e,zoneCompound:t,renderItem:r})=>{let n=(0,rR.mm)(e=>{var t,r;return null!=(r=null==(t=e.selectedItem)?void 0:t.props.id)?r:null}),o=uq(),i=(0,rb.useContext)(uR),a=cA(uR,e=>{var t;let r=null==(t=e.draggedItem)?void 0:t.id;return r?String(r):null}),l=cA(uR,e=>{var t,r,n;if(null==(t=e.draggedItem)?void 0:t.id){let[t]=null!=(n=Object.entries(null!=(r=e.previewIndex)?r:{}).find(([,e])=>!(null==e?void 0:e.ghost)))?n:[];return null==t?void 0:t.split(":")[0]}return null}),s=null==o?void 0:o.defaultView,c=(0,rb.useRef)(new Map),u=(0,rR.jG)(),d=(0,rb.useCallback)(t=>{var r,n,o,i;if(!t||"root"===t)return -1;let a=e.indexOf(t);if(a>-1)return a;let l=null!=(o=null==(n=null==(r=u.getState().state.indexes.nodes)?void 0:r[t])?void 0:n.path)?o:[];for(let t=l.length-1;t>=0;t-=1){let r=null==(i=l[t])?void 0:i.split(":")[0];if(!r||"root"===r)continue;let n=e.indexOf(r);if(n>-1)return n}return -1},[u,e]),p=(0,rb.useMemo)(()=>{let e=new Set;return[n,a,l].forEach(t=>{let r=d(t);r>-1&&e.add(r)}),Array.from(e).sort((e,t)=>e-t)},[l,a,d,n]),h=(0,rb.useCallback)(e=>{let t=s8(e);return p.forEach(e=>{t.includes(e)||t.push(e)}),t.sort((e,t)=>e-t),t},[p]),f=cu({count:e.length,getItemKey:t=>e[t],estimateSize:t=>{var r,n;return r=e[t],null!=(n=dA.get(r))?n:320},getScrollElement:()=>null!=s?s:null,overscan:5,observeElementRect:(e,t)=>s?((e,t)=>{let r=e.scrollElement;if(!r)return;let n=()=>{t({width:r.innerWidth,height:r.innerHeight})};return n(),r.addEventListener("resize",n,s7),()=>{r.removeEventListener("resize",n)}})(e,t):s9(e,t),observeElementOffset:(e,t)=>s?ct(e,t,t=>e.options.horizontal?t.scrollX:t.scrollY):cr(e,t),scrollToFn:(e,t,r)=>co(e,t,r),rangeExtractor:h,initialOffset:()=>s?s.scrollY:0});(0,rb.useEffect)(()=>(i.getState().registerRootVirtualizer(t,{resolveIndex:e=>d(e),virtualizer:f}),()=>{i.getState().unregisterRootVirtualizer(t)}),[d,f,t,i]);let v=(0,rb.useCallback)(e=>{let t=c.current.get(e);if(t)return t;let r=t=>{if(!t)return;let r=Math.ceil(t.getBoundingClientRect().height)||320;"number"==typeof r&&r>0&&(r<=0||dA.set(e,r))};return c.current.set(e,r),r},[]);(0,rb.useEffect)(()=>{let t=new Set(e);Array.from(c.current.keys()).forEach(e=>{t.has(e)||c.current.delete(e)})},[e]);let g=f.getVirtualItems(),m=f.getTotalSize(),b=(0,rb.useMemo)(()=>{let t=[],n=0,o=-1;g.forEach(i=>{if(!i)return;let a=e[i.index],l=Math.max(i.start-n,0);l>0&&t.push((0,rq.jsx)("div",{style:{height:`${l}px`}},`gap:${o}:${i.index}`)),t.push(r({componentId:a,index:i.index,measureRef:v(a)})),n=i.end,o=i.index});let i=Math.max(m-n,0);return i>0&&t.push((0,rq.jsx)("div",{style:{height:`${i}px`}},`gap:${o}:end`)),t},[m,g,v]);return(0,rq.jsx)(rq.Fragment,{children:b})};(0,rH.$)();var dO=(0,ry.f)("DropZone",u5),dT="var(--puck-line-placeholder-width, 2px)",dD=({zoneRef:e,contentIds:t,index:r})=>{let[n,o]=(0,rb.useState)();return((0,rb.useLayoutEffect)(()=>{var n,i,a,l;let s,c=e.current,u=null==c?void 0:c.ownerDocument.defaultView;if(!c||!u)return;let d=e=>parseFloat(null!=e?e:"")||0,p=e=>{let r=t[e];if(void 0===r)return;let n=c.querySelector(`:scope > ${uV(r)}:not([data-dnd-dragging])`);if(n)return{el:n,rect:n.getBoundingClientRect()}},h=c.getBoundingClientRect(),f=u.getComputedStyle(c),v=p(r-1),g=p(r),m=null!=g?g:v,{horizontal:b,reversed:_,forward:k,start:x,end:y,isBefore:w}=du(dc(c,u,f)),I=d(b?f.columnGap:f.rowGap),S=(e,t)=>{var r;return d(null==(r=e?u.getComputedStyle(e):void 0)?void 0:r["start"===t==!_?b?"marginLeft":"marginTop":b?"marginRight":"marginBottom"])},z=d(f.borderLeftWidth),j=d(f.borderTopWidth),E=d(f.borderRightWidth),C=d(f.borderBottomWidth);s=g?v&&w(y(v.rect),x(g.rect))?(y(v.rect)+x(g.rect))/2:x(g.rect)-k*(Math.max(S(g.el,"start"),I)/2):v?y(v.rect)+k*(Math.max(S(v.el,"end"),I)/2):b?_?h.right-E-d(f.paddingRight):h.left+z+d(f.paddingLeft):_?h.bottom-C-d(f.paddingBottom):h.top+j+d(f.paddingTop),b?o({top:(null!=(n=null==m?void 0:m.rect.top)?n:h.top+j+d(f.paddingTop))-h.top+c.scrollTop-j,height:null!=(i=null==m?void 0:m.rect.height)?i:h.height-j-C-d(f.paddingTop)-d(f.paddingBottom),left:dl(s-h.left+c.scrollLeft-z,0,c.scrollWidth),width:dT,transform:"translateX(-50%)"}):o({left:(null!=(a=null==m?void 0:m.rect.left)?a:h.left+z+d(f.paddingLeft))-h.left+c.scrollLeft-z,width:null!=(l=null==m?void 0:m.rect.width)?l:h.width-z-E-d(f.paddingLeft)-d(f.paddingRight),top:dl(s-h.top+c.scrollTop-j,0,c.scrollHeight),height:dT,transform:"translateY(-50%)"})},[e,t,r]),n)?(0,rq.jsx)("div",{className:dO("linePlaceholder"),style:n,"data-puck-line-placeholder":!0}):null},dL=(0,ry.f)("DropZone",u5),dF=({element:e,label:t,override:r})=>e?(0,rq.jsx)("div",{dangerouslySetInnerHTML:{__html:e.outerHTML}}):(0,rq.jsx)(db,{name:t,children:r}),d$=e=>(0,rq.jsx)(dN,(0,rH.X)({},e)),dB=(0,rb.memo)(({zoneCompound:e,componentId:t,index:r,dragAxis:n,collisionAxis:o,inDroppableZone:i,itemRef:a})=>{var l,s,c,u;let d=(0,rR.mm)(e=>e.metadata),p=(0,rb.useContext)(uN),{depth:h=1}=null!=p?p:{},f=(0,rb.useContext)(uR),v=(0,rR.mm)(rV(e=>{var r;return null==(r=e.state.indexes.nodes[t])?void 0:r.flatData.props})),g=(0,rR.mm)(e=>{var r;return null==(r=e.state.indexes.nodes[t])?void 0:r.data.type}),m=(0,rR.jG)(),b=(0,rb.useMemo)(()=>{if(v)return(0,rw.B)({type:g,props:v});let r=f.getState().previewIndex[e];return t===(null==r?void 0:r.props.id)?{type:r.componentType,props:r.props,previewType:r.type,element:r.element}:null},[m,t,e,g,v]),_=(0,rR.mm)(e=>(null==b?void 0:b.type)?e.config.components[b.type]:null),k=(0,rb.useMemo)(()=>({renderDropZone:d$,isEditing:!0,dragRef:null,metadata:(0,rH.X)((0,rH.X)({},d),null==_?void 0:_.metadata)}),[d,null==_?void 0:_.metadata]),x=(0,rR.mm)(e=>e.overrides),y=(0,rR.mm)(e=>{var r;return(null==(r=e.componentState[t])?void 0:r.loadingCount)>0}),w=(0,rR.mm)(e=>{var r;return(null==(r=e.selectedItem)?void 0:r.props.id)===t}),I=(0,rR.mP)("label-component"),S=(0,rR.mP)("canvas-noconfig",{type:null!=(s=null==(l=null==b?void 0:b.type)?void 0:l.toString())?s:""}),z=null!=(u=null!=(c=null==_?void 0:_.label)?c:null==b?void 0:b.type.toString())?u:I,j=(0,rb.useMemo)(()=>(0,rH.s)((0,rH.X)((0,rH.X)({},null==_?void 0:_.defaultProps),null==b?void 0:b.props),{puck:k,editMode:!0}),[null==_?void 0:_.defaultProps,null==b?void 0:b.props,k]),E=dC({component:(0,rb.useMemo)(()=>{var e;return{type:null!=(e=null==b?void 0:b.type)?e:g,props:j}},[null==b?void 0:b.type,g,j])});if(!b)return;let C=_?_.render:()=>(0,rq.jsx)("div",{style:{padding:48,textAlign:"center"},children:S}),M=b.type,A="previewType"in b&&"insert"===b.previewType;return(0,rq.jsx)(u3,{id:t,componentType:M,zoneCompound:e,depth:h+1,index:r,isLoading:y,isSelected:w,label:z,autoDragAxis:n,userDragAxis:o,inDroppableZone:i,itemRef:a,children:e=>{var t;return(null==_?void 0:_.inline)&&!A?(0,rq.jsx)(dM,{Component:C,componentProps:(0,rH.s)((0,rH.X)({},E),{puck:(0,rH.s)((0,rH.X)({},E.puck),{dragRef:e})})}):(0,rq.jsx)("div",{ref:e,children:A?(0,rq.jsx)(dF,{label:z,override:null!=(t=x.componentItem)?t:x.drawerItem,element:"element"in b&&b.element?b.element:void 0}):(0,rq.jsx)(dM,{Component:C,componentProps:E})})}})}),dN=(0,rb.forwardRef)(function(e,t){let{props:{zone:r,allow:n,disallow:o,style:i,className:a,minEmptyHeight:l="128px",collisionAxis:s,as:c},forwardableProps:u}=rE(e),d=(0,rb.useContext)(uN),p=(0,rR.jG)(),{areaId:h,depth:f=0,registerLocalZone:v,unregisterLocalZone:g}=null!=d?d:{},m=(0,rR.mm)(rV(e=>{var t;return h?null==(t=e.state.indexes.nodes[h])?void 0:t.path:null})),b=rw.i;h&&r!==rw.i&&(b=`${h}:${r}`);let _=b===rw.i||r===rw.i||"root"===h,k=cA(uR,e=>e.nextAreaDepthIndex[h||""]),x=(0,rR.mm)(rV(e=>{var t;return null==(t=e.state.indexes.zones[b])?void 0:t.contentIds})),y=(0,rR.mm)(rV(e=>{var t;return null==(t=e.state.indexes.zones[b])?void 0:t.type}));(0,rb.useEffect)(()=>{(!y||"dropzone"===y)&&(null==d?void 0:d.registerZone)&&(null==d||d.registerZone(b))},[y,p]),(0,rb.useEffect)(()=>{"dropzone"===y&&b!==rw.i&&console.warn("DropZones have been deprecated in favor of slot fields and will be removed in a future version of Puck. Please see the migration guide: https://www.puckeditor.com/docs/guides/migrations/dropzones-to-slots")},[y]);let w=(0,rb.useMemo)(()=>x||[],[x]),I=(0,rb.useRef)(null),S=(0,rb.useCallback)(e=>u6(e,{allow:n,disallow:o}),[n,o]),z=cA(uR,e=>{var t;return S(null==(t=e.draggedItem)?void 0:t.data.componentType)}),j=k||_,E=cA(uR,e=>{var t;let r=!0;return(r=null!=(t=e.zoneDepthIndex[b])&&t)&&(r=z),r});(0,rb.useEffect)(()=>(v&&v(b,z||E),()=>{g&&g(b)}),[z,E,b]);let[C,M]=((e,t)=>{var r,n;let o,i=(0,rb.useContext)(uR),a=cA(uR,e=>e.previewIndex[t]),l=(0,rR.mm)(e=>e.state.ui.isDragging),[s,c]=(0,rb.useState)(e),[u,d]=(0,rb.useState)(a),p=(r=(e,t,r,n,o,i)=>{(!r||o)&&(t&&!t.linePlaceholder?c((0,rW.A)(e.filter(e=>e!==t.props.id),t.index,t.props.id)):c(o&&!i?e.filter(e=>e!==n):e),d(t))},n=[],o=lq(),(0,rb.useCallback)((...e)=>(0,rH._)(null,null,function*(){return yield null==o?void 0:o.renderer.rendering,r(...e)}),[...n,o]));return(0,rb.useEffect)(()=>{var t;let r=i.getState(),n=null==(t=r.draggedItem)?void 0:t.id,o=Object.values(r.previewIndex||{});p(e,a,l,n,o.length>0,o.some(e=>null==e?void 0:e.linePlaceholder))},[e,a,l]),[s,u]})(w,b),A=M&&!M.linePlaceholder?1:0,P=C.length===A,O=E&&P,T=(0,rb.useContext)(uR);(0,rb.useEffect)(()=>{let{enabledIndex:e}=T.getState();T.setState({enabledIndex:(0,rH.s)((0,rH.X)({},e),{[b]:E})})},[E,T,b]);let{ref:D}=l8({id:b,collisionPriority:E?f:0,disabled:!O,collisionDetector:cU,type:"dropzone",data:{areaId:h,depth:f,isDroppableTarget:z,path:m||[]}}),L=(0,rR.mm)(e=>(null==e?void 0:e.selectedItem)&&h===(null==e?void 0:e.selectedItem.props.id)),[F]=((e,t)=>{let r=(0,rR.mm)(e=>e.status),[n,o]=(0,rb.useState)(t||"y"),i=(0,rb.useCallback)(()=>{if(e.current){let t=window.getComputedStyle(e.current);"grid"===t.display?o("dynamic"):"flex"===t.display&&"row"===t.flexDirection?o("x"):o("y")}},[e.current]);return(0,rb.useEffect)(()=>{let e=()=>{i()};return window.addEventListener("viewportchange",e),()=>{window.removeEventListener("viewportchange",e)}},[]),(0,rb.useEffect)(i,[r,t]),[n,i]})(I,s),[$,B]=(({zoneCompound:e,userMinEmptyHeight:t,ref:r})=>{let n=(0,rR.jG)(),[o,i]=(0,rb.useState)(0),[a,l]=(0,rb.useState)(!1),{draggedItem:s,isZone:c}=cA(uR,t=>{var r,n;return{draggedItem:(null==(r=t.draggedItem)?void 0:r.data.zone)===e?t.draggedItem:null,isZone:(null==(n=t.draggedItem)?void 0:n.data.zone)===e}}),u=(0,rb.useRef)(0),d=u$(t=>{if(t){let t=dx(n,e);if(i(0),t||0===u.current)return void l(!1);let r=n.getState().selectedItem,o=n.getState().state.indexes.zones,a=n.getState().nodes;a.setOverlayVisible(null==r?void 0:r.props.id,!1),setTimeout(()=>{var t;let n=(null==(t=o[e])?void 0:t.contentIds)||[];a.syncNodes(n),r&&setTimeout(()=>{a.syncNode(r.props.id),a.setOverlayVisible(r.props.id,!0)},200),l(!1)},100)}},[n,o,e]);(0,rb.useEffect)(()=>{if(s&&r.current&&c){let t=r.current.getBoundingClientRect();return u.current=dx(n,e),i(t.height),l(!0),d()}},[r.current,s,d]);let p=isNaN(Number(t))?t:`${t}px`;return[o?`${o}px`:p,a]})({zoneCompound:b,userMinEmptyHeight:l,ref:I}),N=(0,rb.useCallback)(e=>{uB([I,D,t],e)},[D]),R=(0,rR.mm)(e=>e._experimentalVirtualization),W=(null!=h?h:rw.U)===rw.U&&0===f;return(0,rq.jsxs)(null!=c?c:"div",(0,rH.s)((0,rH.X)({},u),{className:`${dL({isRootZone:_,hoveringOverArea:j,isEnabled:E,isAreaSelected:L,hasChildren:w.length>0,isAnimating:B})}${a?` ${a}`:""}`,ref:N,"data-testid":`dropzone:${b}`,"data-puck-dropzone":b,style:(0,rH.s)((0,rH.X)({},i),{"--puck-slot-min-empty-height":$,backgroundColor:null==i?void 0:i.backgroundColor}),children:[R&&W?(0,rq.jsx)(dP,{contentIds:C,zoneCompound:b,renderItem:e=>(0,rq.jsx)(dB,{zoneCompound:b,componentId:e.componentId,dragAxis:F,index:e.index,collisionAxis:s,inDroppableZone:z,itemRef:e.measureRef},e.componentId)}):C.map((e,t)=>(0,rq.jsx)(dB,{zoneCompound:b,componentId:e,dragAxis:F,index:t,collisionAxis:s,inDroppableZone:z},e)),(null==M?void 0:M.linePlaceholder)&&(0,rq.jsx)(dD,{zoneRef:I,contentIds:w,index:M.index})]}))}),dR=({config:e,item:t,metadata:r,fieldTransforms:n})=>{let o=e.components[t.type],i=rL(e,t,t=>(0,rq.jsx)(rF,(0,rH.s)((0,rH.X)({},t),{config:e,metadata:r,fieldTransforms:n})),n),a=(0,rb.useMemo)(()=>({areaId:i.id,depth:1}),[i.id]);return(0,rq.jsx)(uH,{value:a,children:(0,rq.jsx)(o.render,(0,rH.s)((0,rH.X)({},i),{puck:(0,rH.s)((0,rH.X)({},i.puck),{renderDropZone:dW,metadata:(0,rH.X)((0,rH.X)({},r),o.metadata)})}))},i.id)},dW=e=>(0,rq.jsx)(dH,(0,rH.X)({},e)),dH=(0,rb.forwardRef)(function(e,t){let{props:{className:r,style:n,zone:o,as:i},forwardableProps:a}=rE(e),l=(0,rb.useContext)(uN),{areaId:s="root"}=l||{},{config:c,data:u,metadata:d,fieldTransforms:p}=(0,rb.useContext)(dV),h=`${s}:${o}`,f=(null==u?void 0:u.content)||[];return((0,rb.useEffect)(()=>{!f&&(null==l?void 0:l.registerZone)&&(null==l||l.registerZone(h))},[f]),u&&c)?(h!==rw.i&&(f=(0,rw.I)(u,h).zones[h]),(0,rq.jsx)(null!=i?i:"div",(0,rH.s)((0,rH.X)({},a),{className:r,style:n,ref:t,children:f.map(e=>c.components[e.type]?(0,rq.jsx)(dR,{config:c,item:e,metadata:d,fieldTransforms:p},e.props.id):null)}))):null}),dq=e=>(0,rq.jsx)(dX,(0,rH.X)({},e)),dX=(0,rb.forwardRef)(function(e,t){let r=(0,rb.useContext)(uN);return(null==r?void 0:r.mode)==="edit"?(0,rq.jsx)(rq.Fragment,{children:(0,rq.jsx)(dN,(0,rH.s)((0,rH.X)({},e),{ref:t}))}):(0,rq.jsx)(rq.Fragment,{children:(0,rq.jsx)(dH,(0,rH.s)((0,rH.X)({},e),{ref:t}))})}),dV=rb.default.createContext({config:{components:{}},data:{root:{},content:[]},metadata:{}});function dU({config:e,data:t,metadata:r={},fieldTransforms:n}){var o;let i=(0,rH.s)((0,rH.X)({},t),{root:t.root||{},content:t.content||[]}),a="props"in i.root?i.root.props:i.root,l=(null==a?void 0:a.title)||"",s=rL(e,{type:"root",props:(0,rH.s)((0,rH.X)({},a),{puck:{renderDropZone:dq,isEditing:!1,dragRef:null,metadata:r},title:l,editMode:!1,id:"puck-root"})},t=>(0,rq.jsx)(rB,(0,rH.s)((0,rH.X)({},t),{config:e,metadata:r,fieldTransforms:n})),n),c=(0,rb.useMemo)(()=>({mode:"render",depth:0}),[]);return(null==(o=e.root)?void 0:o.render)?(0,rq.jsx)(dV.Provider,{value:{config:e,data:i,metadata:r,fieldTransforms:n},children:(0,rq.jsx)(uH,{value:c,children:(0,rq.jsx)(e.root.render,(0,rH.s)((0,rH.X)({},s),{children:(0,rq.jsx)(dW,{zone:rw.D})}))})}):(0,rq.jsx)(dV.Provider,{value:{config:e,data:i,metadata:r,fieldTransforms:n},children:(0,rq.jsx)(uH,{value:c,children:(0,rq.jsx)(dW,{zone:rw.D})})})}(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var dG=(e,t)=>{let r={back:e.history.back,forward:e.history.forward,setHistories:e.history.setHistories,setHistoryIndex:e.history.setHistoryIndex,hasPast:e.history.hasPast(),hasFuture:e.history.hasFuture(),histories:e.history.histories,index:e.history.index},n={appState:(0,rW.J)(e.state),config:e.config,dispatch:e.dispatch,getPermissions:e.permissions.getPermissions,refreshPermissions:e.permissions.refreshPermissions,resolveDataById:(e,r)=>(function(e,t,r){return(0,rH._)(this,null,function*(){let n=t().state.indexes.nodes[e];n?yield dn(n.data,t,r):console.warn(`Warning: Could not find component with id "${e}" to resolve its data. Component may have been removed or the id is invalid.`)})})(e,t,r),resolveDataBySelector:(e,r)=>(function(e,t,r){return(0,rH._)(this,null,function*(){let n=(0,rW.n)(e,t().state);if(!n)return void console.warn(`Warning: Could not find component for selector "${JSON.stringify(e)}" to resolve its data. Component may have been removed or the selector is invalid.`);let o=(0,rw.f)(n);yield dn(o,t,r)})})(e,t,r),history:r,selectedItem:e.selectedItem||null,getItemBySelector:t=>(0,rW.n)(t,e.state),getItemById:t=>e.state.indexes.nodes[t].data,getSelectorForId:t=>dr(e.state,t),getParentById:t=>{let r=e.state.indexes.nodes[t].parentId;if(null===r)return;let n=e.state.indexes.nodes[r];if(n)return n.data},dictionary:e.dictionary};return n.__private={appState:e.state},n},dZ=(0,rb.createContext)(null),dY=e=>({state:e.state,config:e.config,dispatch:e.dispatch,permissions:e.permissions,history:e.history,selectedItem:e.selectedItem,dictionary:e.dictionary});function dK(){return function(e){let t=(0,rb.useContext)(dZ);if(!t)throw Error("usePuck must be used inside <Puck>.");return(0,rG.f)(t,null!=e?e:e=>e)}}(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var dJ=(0,ry.f)("ComponentList",{ComponentList:"_ComponentList_htktj_1","ComponentList--isExpanded":"_ComponentList--isExpanded_htktj_5","ComponentList-content":"_ComponentList-content_htktj_9","ComponentList-title":"_ComponentList-title_htktj_17","ComponentList-titleIcon":"_ComponentList-titleIcon_htktj_63"}),dQ=({name:e,label:t})=>{var r;let n=(0,rR.mm)(e=>e.overrides),o=(0,rR.mm)(t=>t.permissions.getPermissions({type:e}).insert);return(0,rb.useEffect)(()=>{n.componentItem&&console.warn("The `componentItem` override has been deprecated and renamed to `drawerItem`")},[n]),(0,rq.jsx)(dk.Item,{label:t,name:e,isDragDisabled:!o,children:null!=(r=n.componentItem)?r:n.drawerItem})},d0=({children:e,title:t,id:r})=>{let n=(0,rR.mm)(e=>e.config),o=(0,rR.mm)(e=>e.setUi),i=(0,rR.mm)(e=>e.state.ui.componentList),{expanded:a=!0}=i[r]||{},l=`puck-drawer-category-${r}`,s=(0,rR.mP)("drawer-category-collapse",{title:null!=t?t:""}),c=(0,rR.mP)("drawer-category-expand",{title:null!=t?t:""});return(0,rq.jsxs)("div",{className:dJ({isExpanded:a}),children:[t&&(0,rq.jsxs)("button",{type:"button",className:dJ("title"),"aria-expanded":a,"aria-controls":l,onClick:()=>o({componentList:(0,rH.s)((0,rH.X)({},i),{[r]:(0,rH.s)((0,rH.X)({},i[r]),{expanded:!a})})}),title:a?s:c,children:[(0,rq.jsx)("div",{children:t}),(0,rq.jsx)("div",{className:dJ("titleIcon"),children:a?(0,rq.jsx)(rR.Fh,{size:12}):(0,rq.jsx)(rR.N8,{size:12})})]}),(0,rq.jsx)("div",{className:dJ("content"),id:l,children:(0,rq.jsx)(dk,{children:e||Object.keys(n.components).map(e=>{var t;return(0,rq.jsx)(dQ,{label:null!=(t=n.components[e].label)?t:e,name:e},e)})})})]})};d0.Item=dQ;var d1=()=>{let e=(0,rR.mm)(e=>e.overrides),t=(()=>{let[e,t]=(0,rb.useState)(),r=(0,rR.mm)(e=>e.config),n=(0,rR.mm)(e=>e.state.ui.componentList),o=(0,rR.mP)("drawer-category-other");return(0,rb.useEffect)(()=>{var e,i,a;if(Object.keys(n).length>0){let l,s=[];l=Object.entries(n).map(([e,t])=>{var n,o;return t.components?(t.components.forEach(e=>{s.push(e)}),!1===t.visible)?null:(0,rq.jsx)(d0,{id:e,title:(null==(o=null==(n=r.categories)?void 0:n[e])?void 0:o.title)||t.title||e,children:t.components.map((e,t)=>{var n;let o=r.components[e]||{};return(0,rq.jsx)(d0.Item,{label:null!=(n=o.label)?n:e,name:e,index:t},e)})},e):null});let c=Object.keys(r.components).filter(e=>-1===s.indexOf(e));!(c.length>0)||(null==(e=n.other)?void 0:e.components)||(null==(i=n.other)?void 0:i.visible)===!1||l.push((0,rq.jsx)(d0,{id:"other",title:(null==(a=n.other)?void 0:a.title)||o,children:c.map((e,t)=>{var n;let o=r.components[e]||{};return(0,rq.jsx)(d0.Item,{name:e,label:null!=(n=o.label)?n:e,index:t},e)})},"other")),t(l)}},[r.categories,r.components,n,o]),e})(),r=(0,rb.useMemo)(()=>(e.components&&console.warn("The `components` override has been deprecated and renamed to `drawer`"),e.components||e.drawer||"div"),[e]);return(0,rq.jsx)(r,{children:t||(0,rq.jsx)(d0,{id:"all"})})};(0,rH.$)();var d2=(0,ry.f)("BlocksPlugin",{BlocksPlugin:"_BlocksPlugin_9af19_1"}),d4=(e={})=>{var t,r;return{name:"blocks",label:null!=(t=e.label)?t:"Blocks",render:()=>(0,rq.jsx)("div",{className:d2(),children:(0,rq.jsx)(d1,{})}),icon:null!=(r=e.icon)?r:(0,rq.jsx)(rR.n0,{})}};(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var d3=(e,t,r)=>{var n;let[o,i]=e.split(":");if(!i)return;let a=null==(n=r[o])?void 0:n.data.type,l=a&&a!==rw.U?t.components[a]:t.root;return function(e,t){let r;if("string"!=typeof e)throw Error(`Can't get field definition for path (${e}): Path should be a string`);if(!t||"object"!=typeof t)return;let n=e.split(/\.|\[\d+\]/).filter(Boolean),o=t;for(let e=0;e<n.length;e++){if(r=o[n[e]],e===n.length-1)return r;if(!r||("object"!==r.type||!r.objectFields)&&("array"!==r.type||!r.arrayFields))return;"object"===r.type&&(o=r.objectFields),"array"===r.type&&(o=r.arrayFields)}}(i,null==l?void 0:l.fields)},d5={},d6="outline-item",d8=(e,t,r)=>{let n=e.get(t);if(void 0!==n)return n;let o=r();return e.set(t,o),o},d9=(e,t,r,n,o)=>d8(e,`zone:${t}`,()=>u6(r,((e,t,r)=>{var n;if((null==(n=r.zones[e])?void 0:n.type)!=="slot")return d5;let o=d3(e,t,r.nodes);return(null==o?void 0:o.type)!=="slot"?d5:{allow:o.allow,disallow:o.disallow}})(t,n,o))),d7=(e,t)=>r=>{let n,o,i,a;if(r.type!==d6)return!1;let l=r.data,s=e.outlineStore.getState().acceptCache,{config:c,state:u}=e.appStore.getState(),d=u.indexes,p="row"===t.kind?t.itemId:t.zoneCompound.split(":")[0];return n=l.itemId,o=d.nodes,!d8(s,`subtree:${p}`,()=>{var e;return p===n||((null==(e=o[p])?void 0:e.path)||[]).some(e=>e.split(":")[0]===n)})&&("zone"===t.kind?d9(s,t.zoneCompound,l.componentType,c,d):d9(s,t.zoneCompound,l.componentType,c,d)||(i=t.itemId,a=l.componentType,d8(s,`childZones:${i}`,()=>Object.keys(d.zones).some(e=>e.startsWith(`${i}:`)&&d9(s,e,a,c,d)))))};(0,rH.$)();var pe=()=>{let e=null,t=null,r=()=>{null!==e&&(clearTimeout(e),e=null),t=null};return(0,rU.f)((n,o)=>({status:"idle",draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map,startDrag:e=>n({status:"dragging",draggedRow:e,acceptCache:new Map}),setTarget:(e,t)=>{var r,i,a,l;let s=o();((null==(r=s.indicator)?void 0:r.targetId)!==e.targetId||(null==(i=s.indicator)?void 0:i.position)!==e.position||(null==(a=s.drop)?void 0:a.zone)!==t.zone||(null==(l=s.drop)?void 0:l.index)!==t.index)&&n({indicator:e,drop:t})},clearTarget:()=>{(null!==o().indicator||null!==o().drop)&&n({indicator:null,drop:null})},scheduleExpand:(i,a)=>{t===i||o().tempExpandedIds.has(i)||(r(),t=i,n({expandCandidateId:i}),e=setTimeout(()=>{e=null,t=null,n(e=>({tempExpandedIds:new Set(e.tempExpandedIds).add(i),expandCandidateId:null})),a()},600))},cancelPendingExpand:()=>{r(),null!==o().expandCandidateId&&n({expandCandidateId:null})},endDrag:()=>{r(),n({status:"dropping",indicator:null,drop:null,expandCandidateId:null})},reset:()=>{r(),n({status:"idle",draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map})}}))},pt=(0,rb.createContext)(pe()),pr=()=>(0,rb.useContext)(pt),pn=({kind:e,zoneCompound:t})=>{let r=(0,rR.jG)(),n=pr(),o=`${e}:${t}`,{ref:i}=l8({id:o,type:"outline-zone",accept:(0,rb.useMemo)(()=>d7({appStore:r,outlineStore:n},{kind:"zone",zoneCompound:t}),[r,n,t]),collisionDetector:cU,data:{kind:"zone",zoneCompound:t}}),a=cA(pt,e=>{var t;return(null==(t=e.indicator)?void 0:t.targetId)===o});return(0,rb.useMemo)(()=>({isDropTarget:a,ref:i}),[a,i])};(0,rH.$)(),(0,rH.$)();var po=(0,ry.f)("DropLine",{DropLine:"_DropLine_eyz3q_2","DropLine--top":"_DropLine--top_eyz3q_12","DropLine--bottom":"_DropLine--bottom_eyz3q_16","DropLine--outset":"_DropLine--outset_eyz3q_20"}),pi=({edge:e,outset:t})=>(0,rq.jsx)("div",{className:po({top:"top"===e,bottom:"bottom"===e,outset:!!t})});(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var pa=(0,ry.f)("LayerTree",{"LayerTree-helper":"_LayerTree-helper_1m7e4_2","LayerTree-helperRoot":"_LayerTree-helperRoot_1m7e4_11"}),pl=({zoneCompound:e})=>{let{ref:t,isDropTarget:r}=pn({kind:"empty",zoneCompound:e}),n=(0,rR.mP)("outline-empty"),[o]=e.split(":"),i=o===rw.U;return(0,rq.jsxs)("li",{className:cx(pa("helper"),i?pa("helperRoot"):void 0),"data-puck-drop-target":r||void 0,ref:t,children:[n,r&&(0,rq.jsx)(pi,{edge:"top"})]})};(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var ps=(0,ry.f)("LayerActions",{LayerActions:"_LayerActions_d90t9_2","LayerActions--visible":"_LayerActions--visible_d90t9_18"}),pc=({node:e,visible:t})=>{let r=(0,rR.mm)(e=>e.dispatch),n=pr(),o=(0,rR.mm)(rV(t=>{let r=(0,rW.n)({index:e.index,zone:e.zoneCompound},t.state),n=t.permissions.getPermissions({item:r});return{delete:n.delete,duplicate:n.duplicate}})),i=(0,rR.mP)("outline-item-duplicate"),a=(0,rR.mP)("outline-item-delete"),l=(0,rb.useCallback)(t=>{t.stopPropagation(),"idle"===n.getState().status&&r({type:"remove",index:e.index,zone:e.zoneCompound})},[r,n,e]),s=(0,rb.useCallback)(t=>{t.stopPropagation(),"idle"===n.getState().status&&r({type:"duplicate",sourceIndex:e.index,sourceZone:e.zoneCompound})},[r,n,e.index,e.zoneCompound]);return o.delete||o.duplicate?(0,rq.jsxs)("div",{className:ps({visible:t}),children:[o.duplicate&&(0,rq.jsx)(rR.eu,{onClick:s,title:i,type:"button",children:(0,rq.jsx)(rR._0,{})}),o.delete&&(0,rq.jsx)(rR.eu,{onClick:l,title:a,type:"button",children:(0,rq.jsx)(rR.Me,{})})]}):null},pu=(0,ry.f)("Layer",{Layer:"_Layer_onfgu_1","Layer-inner":"_Layer-inner_onfgu_8","Layer--isSortable":"_Layer--isSortable_onfgu_18","Layer-content":"_Layer-content_onfgu_22","Layer-clickable":"_Layer-clickable_onfgu_29","Layer-caret":"_Layer-caret_onfgu_57","Layer--containsZone":"_Layer--containsZone_onfgu_68","Layer-title":"_Layer-title_onfgu_76","Layer-name":"_Layer-name_onfgu_85","Layer-icon":"_Layer-icon_onfgu_91","Layer-zones":"_Layer-zones_onfgu_101","Layer--isExpanded":"_Layer--isExpanded_onfgu_106","Layer--isSelected":"_Layer--isSelected_onfgu_115","Layer--isExpandCandidate":"_Layer--isExpandCandidate_onfgu_138","Layer--isDragSource":"_Layer--isDragSource_onfgu_143"}),pd=(0,rb.forwardRef)(function({dataIndex:e,depth:t,isSelected:r,node:n,selectedId:o},i){let a=(0,rR.mm)(e=>e.dispatch),l=(0,rR.mm)(e=>{var t,r;return null!=(r=null==(t=e.state.ui.itemExpanded)?void 0:t[n.itemId])&&r}),s=cA(uR,e=>e.hoveringComponent===n.itemId),c=(0,rR.mm)(e=>{var t;let r=(0,rW.n)({index:n.index,zone:n.zoneCompound},e.state);return null==(t=e.permissions.getPermissions({item:r}))?void 0:t.drag}),{indicatorPosition:u,isDragSource:d,isExpandCandidate:p,isTempExpanded:h,rowRef:f}=(({componentType:e,index:t,itemId:r,zoneCompound:n})=>{let o=(0,rR.jG)(),i=pr(),a=(0,rb.useMemo)(()=>d7({appStore:o,outlineStore:i},{kind:"row",itemId:r,zoneCompound:n}),[o,i,r,n]),{handleRef:l,ref:s,isDragSource:c}=sG({id:r,index:t,group:n,type:d6,accept:a,data:{kind:"row",itemId:r,zoneCompound:n,index:t,componentType:e},collisionPriority:1,collisionDetector:(0,rb.useMemo)(()=>cY("y"),[]),transition:{duration:0},plugins:e=>[...e,a2.configure({feedback:"clone",dropAnimation:null})]}),{indicatorPosition:u,isExpandCandidate:d,isTempExpanded:p}=cA(pt,e=>{var t;return{indicatorPosition:(null==(t=e.indicator)?void 0:t.targetId)===r?e.indicator.position:null,isExpandCandidate:e.expandCandidateId===r,isTempExpanded:e.tempExpandedIds.has(r)}});return{rowRef:(0,rb.useCallback)(e=>{s(e),l(e)},[s,l]),isDragSource:c,indicatorPosition:u,isExpandCandidate:d,isTempExpanded:p}})({componentType:n.componentType,index:n.index,itemId:n.itemId,zoneCompound:n.zoneCompound}),v=(0,rb.useContext)(uR),g=pr(),m=(0,rR.mP)("outline-item-collapse"),b=(0,rR.mP)("outline-item-expand"),_=n.childZones.length>0,k=(0,rb.useCallback)(e=>{a({type:"setUi",ui:{itemSelector:e}})},[a]),x=l||h,y=1!==n.childZones.length;return(0,rq.jsxs)("li",{ref:i,className:pu({containsZone:_,isDragSource:d,isExpandCandidate:p,isExpanded:x,isHovering:s,isSelected:r,isSortable:c}),"data-index":e,"data-puck-layer-tree-id":n.itemId,children:[null!==u&&(0,rq.jsx)(pi,{edge:"before"===u?"top":"bottom",outset:!0}),(0,rq.jsxs)("div",{className:pu("inner"),ref:f,onMouseEnter:e=>{e.stopPropagation(),"idle"===g.getState().status&&v.setState({hoveringComponent:n.itemId})},onMouseLeave:e=>{e.stopPropagation(),v.setState({hoveringComponent:null})},children:[(0,rq.jsx)("div",{className:pu("caret"),children:(0,rq.jsx)(rR.eu,{onClick:e=>{e.stopPropagation(),"idle"===g.getState().status&&a({type:"setUi",ui:e=>{var t;let r=(0,rH.X)({},e.itemExpanded);return(null==(t=e.itemExpanded)?void 0:t[n.itemId])?delete r[n.itemId]:r[n.itemId]=!0,{itemExpanded:r}},recordHistory:!1})},title:l?m:b,type:"button",children:(0,rq.jsx)(rR.E4,{})})}),(0,rq.jsxs)("div",{className:pu("content"),children:[(0,rq.jsx)("button",{type:"button",className:pu("clickable"),onClick:()=>{"idle"===g.getState().status&&(k({index:n.index,zone:n.zoneCompound}),v.getState().scrollToComponent(n.itemId))},children:(0,rq.jsxs)("div",{className:pu("title"),children:[(0,rq.jsx)("div",{className:pu("icon"),children:"Text"===n.componentType||"Heading"===n.componentType?(0,rq.jsx)(rR.sn,{}):(0,rq.jsx)(rR.x3,{})}),(0,rq.jsx)("div",{className:pu("name"),children:n.label})]})}),(0,rq.jsx)(pc,{node:n,visible:s&&!d})]})]}),_&&x&&n.childZones.map(e=>(0,rq.jsx)("div",{className:pu("zones"),children:(0,rq.jsx)(pk,{depth:y?t+1:t,selectedId:o,tree:y?e:(0,rH.s)((0,rH.X)({},e),{label:void 0})})},e.zoneCompound))]})});(0,rH.$)();var pp={LayerTree:"_LayerTree_o5tyt_1","LayerTree--nested":"_LayerTree--nested_o5tyt_12"},ph=(0,ry.f)("LayerTree",pp),pf=({depth:e,selectedId:t,tree:r})=>(0,rq.jsxs)("ul",{className:ph({nested:e>0}),children:[0===r.items.length&&(0,rq.jsx)(pl,{zoneCompound:r.zoneCompound}),r.items.map(r=>(0,rq.jsx)(pd,{depth:e,isSelected:t===r.itemId,node:r,selectedId:t},r.itemId))]});(0,rH.$)();var pv=(0,ry.f)("LayerTree",pp),pg=new Map,pm=({depth:e,selectedId:t,tree:r})=>{let n=(0,rb.useRef)(null),o=cA(pt,e=>{var t;return(null==(t=e.draggedRow)?void 0:t.zoneCompound)===r.zoneCompound?e.draggedRow.index:null}),i=(0,rb.useCallback)(e=>{let t=s8(e);return null===o||t.includes(o)||(t.push(o),t.sort((e,t)=>e-t)),t},[o]),a=cu({count:r.items.length,estimateSize:e=>{var t,n;return t=r.items[e].itemId,null!=(n=pg.get(t))?n:32},getItemKey:e=>r.items[e].itemId,getScrollElement:()=>(e=>{var t;let r=null!=(t=null==e?void 0:e.parentElement)?t:null;for(;r;){let{overflow:e,overflowY:t}=getComputedStyle(r);if([e,t].some(e=>/auto|scroll/.test(e)))return r;r=r.parentElement}return null})(n.current),overscan:8,rangeExtractor:i,measureElement:e=>{let t=Math.ceil(e.getBoundingClientRect().height),r=e.dataset.puckLayerTreeId;return r&&(t<=0||pg.set(r,t)),t||32}}),l=a.getVirtualItems(),s=a.getTotalSize(),c=[],u=0,d=-1;l.forEach(n=>{let o=r.items[n.index],i=Math.max(n.start-u,0);i>0&&c.push((0,rq.jsx)("li",{"aria-hidden":"true",style:{height:`${i}px`}},`gap:${r.zoneCompound}:${d}:${n.index}`)),c.push((0,rq.jsx)(pd,{dataIndex:n.index,depth:e,isSelected:t===o.itemId,node:o,ref:a.measureElement,selectedId:t},o.itemId)),u=n.end,d=n.index});let p=Math.max(s-u,0);return p>0&&c.push((0,rq.jsx)("li",{"aria-hidden":"true",style:{height:`${p}px`}},`gap:${r.zoneCompound}:${d}:end`)),(0,rq.jsxs)("ul",{className:pv({nested:e>0}),ref:n,children:[0===r.items.length&&(0,rq.jsx)(pl,{zoneCompound:r.zoneCompound}),c]})};(0,rH.$)();var pb=(0,ry.f)("LayerTree",{"LayerTree-zoneTitle":"_LayerTree-zoneTitle_fvhlh_2","LayerTree-zoneIcon":"_LayerTree-zoneIcon_fvhlh_19"}),p_=({label:e,zoneCompound:t})=>{let{ref:r,isDropTarget:n}=pn({kind:"label",zoneCompound:t});return(0,rq.jsxs)("div",{className:pb("zoneTitle"),"data-puck-drop-target":n||void 0,ref:r,children:[(0,rq.jsx)("div",{className:pb("zoneIcon"),children:(0,rq.jsx)(rR.DV,{})}),e,n&&(0,rq.jsx)(pi,{edge:"bottom"})]})},pk=({depth:e,selectedId:t,tree:r})=>{let n=0===e&&r.items.length>=25;return(0,rq.jsxs)(rq.Fragment,{children:[r.label&&(0,rq.jsx)(p_,{label:r.label,zoneCompound:r.zoneCompound}),n?(0,rq.jsx)(pm,{depth:e,selectedId:t,tree:r}):(0,rq.jsx)(pf,{depth:e,selectedId:t,tree:r})]})};(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var px=e=>{if("u"<typeof document)return;let t=document.getElementById("preview-frame");e?null==t||t.setAttribute("data-puck-outline-dragging","true"):null==t||t.removeAttribute("data-puck-outline-dragging")},py=(e,t,r)=>{var n,o,i;let a=r.outlineDndStore.getState(),l=a.draggedRow;if(!l)return;let s=e.operation.target;if(!s){a.cancelPendingExpand(),a.clearTarget();return}let c=s.data;if("zone"===c.kind){a.cancelPendingExpand(),a.setTarget({targetId:s.id.toString(),position:"inside"},{zone:c.zoneCompound,index:0});return}let{config:u,state:d}=r.appStore.getState(),p=d.indexes;if(d9(a.acceptCache,c.zoneCompound,l.componentType,u,p)){let e=null==(n=t.collisionObserver.collisions[0])?void 0:n.data,r=cK(null==e?void 0:e.direction);a.setTarget({targetId:s.id.toString(),position:r},{zone:c.zoneCompound,index:cJ({position:r,sourceIndex:l.index,targetIndex:c.index,isSameZone:c.zoneCompound===l.zoneCompound})})}else a.clearTarget();let h=!!(null==(o=d.ui.itemExpanded)?void 0:o[c.itemId])||a.tempExpandedIds.has(c.itemId),f=(i=c.itemId,Object.keys(p.zones).some(e=>e.startsWith(`${i}:`)));!h&&f?a.scheduleExpand(c.itemId,()=>{requestAnimationFrame(()=>t.collisionObserver.forceUpdate(!0))}):a.cancelPendingExpand()},pw=[],pI=({children:e})=>{let t=(0,rR.jG)(),r=(0,rb.useContext)(uR),[n]=(0,rb.useState)(()=>pe()),o=(0,rR.mm)(e=>{var t,r;return null!=(r=null==(t=e.dnd)?void 0:t.disableOutlineDrag)&&r}),i=cW({mouse:[new ld.Distance({value:5})]}),a=(0,rb.useMemo)(()=>({outlineDndStore:n,appStore:t,scrollToComponent:e=>r.getState().scrollToComponent(e)}),[n,t,r]);return(0,rq.jsx)(pt.Provider,{value:n,children:(0,rq.jsx)(lH,{sensors:o?pw:i,onBeforeDragStart:e=>{((e,t)=>{let r=e.operation.source,n=null==r?void 0:r.data;if(!r||!n)return;let o=t.appStore.getState(),i=(0,rW.n)({zone:n.zoneCompound,index:n.index},o.state);i&&o.permissions.getPermissions({item:i}).drag?(t.outlineDndStore.getState().startDrag({itemId:n.itemId,zoneCompound:n.zoneCompound,index:n.index,componentType:n.componentType}),px(!0),o.dispatch({type:"setUi",ui:{isDragging:!0},recordHistory:!1})):e.preventDefault()})(e,a)},onDragOver:(e,t)=>{e.preventDefault(),py(e,t,a)},onDragMove:(e,t)=>{py(e,t,a)},onDragEnd:e=>{((e,t)=>{let{source:r}=e.operation,n=t.outlineDndStore.getState(),o=n.draggedRow,i=e.canceled?null:n.drop,a=t.appStore.getState().dispatch;if(px(!1),o&&i){var l,s;let e,r,n,c;di(o.itemId,{zone:o.zoneCompound,index:o.index},{zone:i.zone,index:i.index},t.appStore);let u=i.zone!==o.zoneCompound||i.index!==o.index;a({type:"setUi",ui:{itemSelector:{zone:i.zone,index:i.index},isDragging:!1},recordHistory:u}),l=o.itemId,s=t.scrollToComponent,r=0,n=0,c=()=>{var t;let o=null==(t=uq())?void 0:t.querySelector(`[data-puck-component="${l}"]`),i=o?o.getBoundingClientRect().top:null;(r=i===e?r+1:0,e=i,n+=1,r>=2||n>=60)?s(l):requestAnimationFrame(c)},requestAnimationFrame(c)}else a({type:"setUi",ui:{isDragging:!1},recordHistory:!1});n.endDrag();let c=()=>t.outlineDndStore.getState().reset();if(r&&"idle"!==r.status){let e=nu(()=>{"idle"===r.status&&(c(),null==e||e())})}else c()})(e,a)},children:e})})};(0,rH.$)(),(0,rH.$)();var pS=e=>{let t={};return Object.keys(e).forEach(e=>{let[r]=e.split(":");r&&(t[r]||(t[r]=[]),t[r].push(e))}),t},pz=({config:e,label:t,nodes:r,zoneCompound:n,zones:o,zonesByParent:i=pS(o),componentFallbackLabel:a})=>{var l,s;return{items:(null!=(s=null==(l=o[n])?void 0:l.contentIds)?s:[]).map((t,a)=>(({config:e,itemId:t,index:r,nodes:n,zoneCompound:o,zones:i,zonesByParent:a,componentFallbackLabel:l})=>{var s,c,u,d;let p=n[t],h=null!=(c=null==(s=null==p?void 0:p.data.type)?void 0:s.toString())?c:l,f=null!=(d=null==(u=e.components[h])?void 0:u.label)?d:h;return{childZones:(a[t]||[]).map(t=>pz({config:e,nodes:n,zoneCompound:t,zones:i,zonesByParent:a})),componentType:h,index:r,itemId:t,label:f,zoneCompound:o}})({config:e,itemId:t,index:a,nodes:r,zoneCompound:n,zones:o,zonesByParent:i})),label:((e,t,r,n)=>{var o,i;if(void 0!==n)return n;let[,a]=e.split(":");if(a)return null!=(i=null==(o=d3(e,r,t))?void 0:o.label)?i:a})(n,r,e,t),zoneCompound:n}},pj=(0,ry.f)("LayerTreeRoot",{LayerTreeRoot:"_LayerTreeRoot_1qowl_1"}),pE=({selectedId:e,trees:t})=>{let r=(0,rR.mm)(e=>{var t,r;return null!=(r=null==(t=e.dnd)?void 0:t.disableOutlineDrag)&&r});return(0,rq.jsx)(pI,{children:(0,rq.jsx)("div",{className:pj(),"data-puck-dnd-disabled":r||void 0,children:t.map(t=>(0,rq.jsx)(pk,{depth:0,selectedId:e,tree:t},t.zoneCompound))})})};(0,rH.$)(),(0,rH.$)();var pC=(0,ry.f)("CollapseAll",{CollapseAll:"_CollapseAll_1r4cy_1","CollapseAll-icon":"_CollapseAll-icon_1r4cy_5","CollapseAll--visible":"_CollapseAll--visible_1r4cy_10"}),pM=function({className:e}){let t=(0,rR.mm)(e=>{var t;return Object.keys(null!=(t=e.state.ui.itemExpanded)?t:{}).length>0}),r=(0,rR.mm)(e=>e.dispatch),n=(0,rR.mP)("outline-header-collapseall");return(0,rq.jsx)("div",{className:cx(pC({visible:t}),e),children:(0,rq.jsx)(rR.eu,{title:n,onClick:()=>{r({type:"setUi",ui:{itemExpanded:{}}})},children:(0,rq.jsx)(rR.VQ,{className:pC("icon")})})})};(0,rH.$)(),(0,rH.$)();var pA=(0,ry.f)("OutlineHeader",{OutlineHeader:"_OutlineHeader_ntv8r_1"}),pP=({children:e,title:t})=>{let r=(0,rR.mP)("outline-header-title");return(0,rq.jsxs)("div",{className:pA(),children:[(0,rq.jsx)(ud,{rank:"2",size:"xs",children:null!=r?r:t}),e]})};(0,rH.$)();var pO=(0,ry.f)("OutlineWrapper",{OutlineWrapper:"_OutlineWrapper_b9ln0_1","OutlineWrapper-collapseAll":"_OutlineWrapper-collapseAll_b9ln0_9","OutlineWrapper-layers":"_OutlineWrapper-layers_b9ln0_15"}),pT=({children:e})=>(0,rq.jsx)("div",{className:pO(),children:e}),pD=()=>{let e=(0,rR.mm)(e=>e.overrides.outline),t=(0,rR.mm)(e=>e.config),r=(0,rR.mm)(e=>e.state.indexes.nodes),n=(0,rR.mm)(e=>e.state.indexes.zones),o=(0,rR.mm)(e=>{var t;return(null==(t=e.selectedItem)?void 0:t.props.id)||null}),i=(0,rR.mP)("label-component"),a=(0,rR.mm)(rV(e=>Object.keys(e.state.indexes.zones).filter(e=>"root"===e.split(":")[0]))),l=(0,rb.useMemo)(()=>a.map(e=>pz({config:t,label:1===a.length?"":e.split(":")[1],nodes:r,zoneCompound:e,zones:n,componentFallbackLabel:i})),[t,r,a,n,i]),s=(0,rb.useMemo)(()=>e||pT,[e]);return(0,rq.jsxs)(s,{children:[(0,rq.jsx)(pP,{children:(0,rq.jsx)(pM,{className:pO("collapseAll")})}),(0,rq.jsx)("div",{className:pO("layers"),children:(0,rq.jsx)(pE,{selectedId:o,trees:l})})]})};(0,rH.$)();var pL=(0,ry.f)("OutlinePlugin",{OutlinePlugin:"_OutlinePlugin_1ylsc_1"}),pF=(e={})=>{var t,r;return{name:"outline",label:null!=(t=e.label)?t:"Outline",render:()=>(0,rq.jsx)("div",{className:pL(),children:(0,rq.jsx)(pD,{})}),icon:null!=(r=e.icon)?r:(0,rq.jsx)(rR.DV,{})}};(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var p$=(0,ry.f)("Breadcrumbs",{Breadcrumbs:"_Breadcrumbs_8c6w5_1","Breadcrumbs-breadcrumbLabel":"_Breadcrumbs-breadcrumbLabel_8c6w5_7","Breadcrumbs-breadcrumb":"_Breadcrumbs-breadcrumb_8c6w5_7"}),pB=({children:e,numParents:t=1})=>{let r,n,o,i,a,l,s=(0,rR.mm)(e=>e.setUi),c=(r=(0,rR.mm)(e=>{var t;return null==(t=e.selectedItem)?void 0:t.props.id}),n=(0,rR.mm)(e=>e.config),o=(0,rR.mm)(e=>{var t;return null==(t=e.state.indexes.nodes[r])?void 0:t.path}),i=(0,rR.jG)(),a=(0,rR.mP)("label-page"),l=(0,rR.mP)("label-component"),(0,rb.useMemo)(()=>{let e=(null==o?void 0:o.map(e=>{var t,r,o,s;let[c]=e.split(":");if("root"===c)return{label:(null==(t=null==n?void 0:n.root)?void 0:t.label)||a,selector:null};let u=i.getState().state.indexes.nodes[c],d=u.path[u.path.length-1],p=((null==(r=i.getState().state.indexes.zones[d])?void 0:r.contentIds)||[]).indexOf(c);return{label:u?null!=(s=null==(o=n.components[u.data.type])?void 0:o.label)?s:u.data.type:l,selector:u?{index:p,zone:u.path[u.path.length-1]}:null}}))||[];return t?e.slice(e.length-t):e},[o,t,a,l]));return 0===c.length?null:(0,rq.jsxs)("div",{className:p$(),children:[c.map((e,t)=>(0,rq.jsxs)("div",{className:p$("breadcrumb"),children:[(0,rq.jsx)("button",{type:"button",className:p$("breadcrumbLabel"),onClick:()=>s({itemSelector:e.selector}),children:e.label}),(0,rq.jsx)(rR.E4,{size:16})]},t)),e]})};(0,rH.$)(),(0,rH.$)();var pN=(0,ry.f)("PuckFields",{PuckFields:"_PuckFields_1tz2l_1","PuckFields--isLoading":"_PuckFields--isLoading_1tz2l_6","PuckFields-loadingOverlay":"_PuckFields-loadingOverlay_1tz2l_10","PuckFields-loadingOverlayInner":"_PuckFields-loadingOverlayInner_1tz2l_25","PuckFields-field":"_PuckFields-field_1tz2l_32","PuckFields-rows":"_PuckFields-rows_1tz2l_37","PuckFields--wrapFields":"_PuckFields--wrapFields_1tz2l_41"}),pR=e=>{var t;return e.fields.id===((null==(t=e.selectedItem)?void 0:t.props.id)||"root")},pW=({fieldName:e})=>{let t=(0,rR.mm)(e=>e.overrides.fieldTypes),r=(0,rR.mm)(t=>t.fields.fields[e]),n=(0,rR.mm)(t=>((t.selectedItem?t.selectedItem.readOnly:t.state.data.root.readOnly)||{})[e]),o=(0,rR.mm)(t=>r?t.selectedItem?`${t.selectedItem.props.id}_${r.type}_${e}`:`root_${r.type}_${e}`:null),i=(0,rR.mm)(rV(e=>{let{selectedItem:t,permissions:r}=e;return t?r.getPermissions({item:t}):r.getPermissions({root:!0})})),a=(0,rR.jG)(),l=(0,rb.useCallback)((t,r)=>(0,rH._)(null,null,function*(){let{dispatch:n,state:o,selectedItem:i,resolveComponentData:l}=a.getState(),{data:s,ui:c}=o,{itemSelector:u}=c,d=s.root.props||s.root,p=i?i.props:d,h=(0,rH.s)((0,rH.X)({},p),{[e]:t});if(i&&u){let e=yield l((0,rH.s)((0,rH.X)({},i),{props:h}),"replace"),t=dr(a.getState().state,i.props.id);if(!t)return;n({type:"replace",destinationIndex:t.index,destinationZone:t.zone||rw.i,data:e.node,ui:r});return}n(s.root.props?{type:"replaceRoot",root:(yield l((0,rH.s)((0,rH.X)({},s.root),{props:h}),"replace")).node,ui:(0,rH.X)((0,rH.X)({},c),r),recordHistory:!0}:{type:"setData",data:{root:h}})}),[e]),s=(0,rb.useContext)(cP.ctx);return((0,rb.useEffect)(()=>a.subscribe(t=>{var r;return null==(r=t.getCurrentData().props)?void 0:r[e]},t=>{s.setState({[e]:t})}),[a,s]),o&&c6(t,r))?(0,rq.jsx)(cC,{className:pN("field"),collapsible:uy(r,t),children:(0,rq.jsx)(uj,{field:r,name:e,id:o,readOnly:!i.edit||n,onChange:l})},o):null},pH=(0,rb.memo)(({fieldName:e})=>{let t=(0,rR.jG)(),r=(0,rb.useMemo)(()=>{var r;let n=null==(r=t.getState().getCurrentData().props)?void 0:r[e];return{[e]:n}},[]);return(0,rq.jsx)(cP.Provider,{value:r,children:(0,rq.jsx)(pW,{fieldName:e})})}),pq=({children:e})=>(0,rq.jsx)(rq.Fragment,{children:e}),pX=({fields:e})=>(0,rq.jsx)(rq.Fragment,{children:Object.values(e)}),pV=({fields:e})=>{let t=(0,rR.mm)(pR),r=(0,rR.mm)(e=>{var t,r;return null==(r=e.getComponentConfig(null==(t=e.selectedItem)?void 0:t.type))?void 0:r.renderFields});return(0,rq.jsx)("div",{className:pN("rows"),children:t&&(0,rq.jsx)(null!=r?r:pX,{fields:e})})},pU=({children:e})=>{let t=(0,rR.jG)(),r=(0,rR.mm)(e=>e.state.ui.fieldTab),n=(0,rb.useCallback)((e,{reason:r})=>{let n=t.getState();("missing"!==r||pR(n))&&n.state.ui.fieldTab!==e&&n.dispatch({type:"setUi",ui:{fieldTab:e}})},[t]);return(0,rq.jsx)(uL,{value:r,onChange:n,children:e})},pG=(0,rb.memo)(({wrapFields:e=!0})=>{let t=(0,rR.mm)(e=>e.overrides),r=(0,rR.mm)(e=>{var t,r;let n=e.selectedItem?null==(t=e.componentState[e.selectedItem.props.id])?void 0:t.loadingCount:null==(r=e.componentState.root)?void 0:r.loadingCount;return(null!=n?n:0)>0}),n=(0,rR.mm)(rV(e=>e.state.ui.itemSelector)),o=(0,rR.mm)(e=>{var t;return null==(t=e.selectedItem)?void 0:t.props.id}),i=(0,rR.jG)();(0,rR.Yy)(i,o);let a=(0,rR.mm)(pR),l=(0,rR.mm)(e=>e.fields.loading),s=(0,rR.mm)(rV(e=>{let{fields:t}=e.fields;return Object.keys(t).filter(r=>c6(e.overrides.fieldTypes,t[r]))})),c=(0,rb.useMemo)(()=>{let e={};return a&&s.forEach(t=>{e[t]=(0,rq.jsx)(pH,{fieldName:t},t)}),e},[a,s]),u=l||r,d=(0,rb.useMemo)(()=>t.fields||pq,[t]);return(0,rq.jsxs)("form",{className:pN({wrapFields:e}),onSubmit:e=>{e.preventDefault()},children:[(0,rq.jsx)(pU,{children:(0,rq.jsx)(d,{isLoading:u,itemSelector:n,fields:c,children:(0,rq.jsx)(pV,{fields:c})})}),u&&(0,rq.jsx)("div",{className:pN("loadingOverlay"),children:(0,rq.jsx)("div",{className:pN("loadingOverlayInner"),children:(0,rq.jsx)(rR.cD,{size:16})})})]})});(0,rH.$)();var pZ=(0,ry.f)("FieldsPlugin",{FieldsPlugin:"_FieldsPlugin_1q574_1","FieldsPlugin-header":"_FieldsPlugin-header_1q574_7"}),pY=()=>{let e=(0,rR.mP)("label-page"),t=(0,rR.mm)(e=>{var t,r;let n=e.selectedItem;return n?null!=(r=null==(t=e.config.components[n.type])?void 0:t.label)?r:n.type:null});return null!=t?t:e},pK=({desktopSideBar:e="right",label:t,icon:r}={})=>({name:"fields",label:null!=t?t:"Fields",render:()=>(0,rq.jsxs)("div",{className:pZ(),children:[(0,rq.jsx)("div",{className:pZ("header"),children:(0,rq.jsx)(pB,{numParents:2,children:(0,rq.jsx)(pY,{})})}),(0,rq.jsx)(pG,{})]}),icon:null!=r?r:(0,rq.jsx)(rR.XH,{}),mobileOnly:"right"===e});(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var pJ=`@import "https://cdn.puck.run/editor/inter.css";

/* styles/color.css */
@layer puck-tokens {
  :root {
    --puck-color-rose-01: #4a001c;
    --puck-color-rose-02: #670833;
    --puck-color-rose-03: #87114c;
    --puck-color-rose-04: #a81a66;
    --puck-color-rose-05: #bc5089;
    --puck-color-rose-06: #cc7ca5;
    --puck-color-rose-07: #d89aba;
    --puck-color-rose-08: #e3b8cf;
    --puck-color-rose-09: #efd6e3;
    --puck-color-rose-10: #f6eaf1;
    --puck-color-rose-11: #faf4f8;
    --puck-color-rose-12: #fef8fc;
    --puck-color-azure-01: #00175d;
    --puck-color-azure-02: #002c77;
    --puck-color-azure-03: #014292;
    --puck-color-azure-04: #0158ad;
    --puck-color-azure-05: #3479be;
    --puck-color-azure-06: #6499cf;
    --puck-color-azure-07: #88b0da;
    --puck-color-azure-08: #abc7e5;
    --puck-color-azure-09: #cfdff0;
    --puck-color-azure-10: #e7eef7;
    --puck-color-azure-11: #f3f6fb;
    --puck-color-azure-12: #f7faff;
    --puck-color-green-01: #002000;
    --puck-color-green-02: #043604;
    --puck-color-green-03: #084e08;
    --puck-color-green-04: #0c680c;
    --puck-color-green-05: #1d882f;
    --puck-color-green-06: #2faa53;
    --puck-color-green-07: #56c16f;
    --puck-color-green-08: #7dd78b;
    --puck-color-green-09: #b8e8bf;
    --puck-color-green-10: #ddf3e0;
    --puck-color-green-11: #eff8f0;
    --puck-color-green-12: #f3fcf4;
    --puck-color-yellow-01: #211000;
    --puck-color-yellow-02: #362700;
    --puck-color-yellow-03: #4c4000;
    --puck-color-yellow-04: #645a00;
    --puck-color-yellow-05: #877614;
    --puck-color-yellow-06: #ab9429;
    --puck-color-yellow-07: #bfac4e;
    --puck-color-yellow-08: #d4c474;
    --puck-color-yellow-09: #e6deb1;
    --puck-color-yellow-10: #f3efd9;
    --puck-color-yellow-11: #f9f7ed;
    --puck-color-yellow-12: #fcfaf0;
    --puck-color-red-01: #4c0000;
    --puck-color-red-02: #6a0a10;
    --puck-color-red-03: #8a1422;
    --puck-color-red-04: #ac1f35;
    --puck-color-red-05: #bf5366;
    --puck-color-red-06: #ce7e8e;
    --puck-color-red-07: #d99ca8;
    --puck-color-red-08: #e4b9c2;
    --puck-color-red-09: #efd7db;
    --puck-color-red-10: #f6eaec;
    --puck-color-red-11: #faf4f5;
    --puck-color-red-12: #fff9fa;
    --puck-color-grey-01: #181818;
    --puck-color-grey-02: #292929;
    --puck-color-grey-03: #404040;
    --puck-color-grey-04: #5a5a5a;
    --puck-color-grey-05: #767676;
    --puck-color-grey-06: #949494;
    --puck-color-grey-07: #ababab;
    --puck-color-grey-08: #c3c3c3;
    --puck-color-grey-09: #dcdcdc;
    --puck-color-grey-10: #efefef;
    --puck-color-grey-11: #f5f5f5;
    --puck-color-grey-12: #fafafa;
    --puck-color-black: #000000;
    --puck-color-white: #ffffff;
  }
}

/* styles/tokens.css */
@layer puck-tokens {
  :root {
    --puck-color-surface: var(--puck-color-white);
    --puck-color-surface-muted: var(--puck-color-grey-11);
    --puck-color-surface-subtle: var(--puck-color-grey-12);
    --puck-color-surface-inverse: var(--puck-color-grey-01);
    --puck-color-border: var(--puck-color-grey-09);
    --puck-color-border-hover: var(--puck-color-grey-05);
    --puck-color-border-muted: var(--puck-color-grey-10);
    --puck-color-border-inverse: var(--puck-color-grey-05);
    --puck-color-text: var(--puck-color-black);
    --puck-color-text-secondary: var(--puck-color-grey-04);
    --puck-color-text-muted: var(--puck-color-grey-05);
    --puck-color-text-subtle: var(--puck-color-grey-07);
    --puck-color-text-inverse: var(--puck-color-white);
    --puck-opacity-text-inverse: 0.75;
    --puck-color-interactive: var(--puck-color-azure-04);
    --puck-color-interactive-hover: var(--puck-color-azure-03);
    --puck-color-interactive-active: var(--puck-color-azure-02);
    --puck-color-interactive-subtle: var(--puck-color-azure-10);
    --puck-color-interactive-soft: var(--puck-color-azure-11);
    --puck-color-interactive-soft-hover: var(--puck-color-azure-12);
    --puck-color-interactive-neutral-hover: var(--puck-color-grey-10);
    --puck-color-interactive-inverse-hover: var(--puck-color-azure-06);
    --puck-color-interactive-inverse-active: var(--puck-color-azure-07);
    --puck-color-focus-ring: var(--puck-color-azure-05);
    --puck-color-selection-bg: color-mix( in srgb, var(--puck-color-azure-09) 30%, transparent );
    --puck-color-selection-border: var(--puck-color-azure-08);
    --puck-color-line-placeholder: var(--puck-color-azure-06);
    --puck-color-highlight: var(--puck-color-rose-07);
    --puck-color-bg-disabled: var(--puck-color-grey-07);
    --puck-color-text-disabled: var(--puck-color-grey-03);
    --puck-color-overlay-backdrop: color-mix( in srgb, var(--puck-color-black) 75%, transparent );
    --puck-space-1: 4px;
    --puck-space-2: 8px;
    --puck-space-3: 12px;
    --puck-space-4: 16px;
    --puck-space-5: 24px;
    --puck-space-chrome-gutter: var(--puck-space-4);
    --puck-radius-none: 0;
    --puck-radius-xs: 2px;
    --puck-radius-s: 3px;
    --puck-radius-m: 4px;
    --puck-radius-l: 8px;
    --puck-radius-pill: 30px;
    --puck-radius-round: 100%;
    --puck-border-width-hairline: 0.5px;
    --puck-border-width-regular: 1px;
    --puck-border-width-focus: 2px;
    --puck-border-width-strong: 4px;
    --puck-duration-fast: 50ms;
    --puck-duration-medium: 150ms;
    --puck-duration-slow: 250ms;
    --puck-ease-exit: ease-in;
    --puck-ease-emphasized: ease-in-out;
    --puck-ease-entrance: ease-out;
    --puck-font-weight-regular: 400;
    --puck-font-weight-medium: 500;
    --puck-font-weight-semibold: 600;
    --puck-font-weight-bold: 700;
    --puck-font-weight-heavy: 800;
    --puck-letter-spacing-ui: 0.05ch;
    --puck-letter-spacing-heading: 0.08ch;
    --puck-icon-size-xs: 14px;
    --puck-icon-size-s: 16px;
    --puck-icon-size-m: 18px;
    --puck-icon-size-l: 24px;
    --puck-space-m-unitless: 24;
    --puck-user-sidebar-left-width: var(--puck-sidebar-width);
    --puck-user-sidebar-right-width: var(--puck-sidebar-width);
    --puck-slot-min-empty-height: 128px;
    --puck-line-placeholder-width: 2px;
  }
}

/* styles/typography.css */
@layer puck-tokens {
  :root {
    --puck-font-size-scale-base-unitless: 12;
    --puck-font-size-xxxs-unitless: 12;
    --puck-font-size-xxs-unitless: 14;
    --puck-font-size-xs-unitless: 16;
    --puck-font-size-s-unitless: 18;
    --puck-font-size-m-unitless: 21;
    --puck-font-size-l-unitless: 24;
    --puck-font-size-xl-unitless: 28;
    --puck-font-size-xxl-unitless: 36;
    --puck-font-size-xxxl-unitless: 48;
    --puck-font-size-xxxxl-unitless: 56;
    --puck-font-size-xxxs: calc( 1rem * var(--puck-font-size-xxxs-unitless) / 16 );
    --puck-font-size-xxs: calc(1rem * var(--puck-font-size-xxs-unitless) / 16);
    --puck-font-size-xs: calc(1rem * var(--puck-font-size-xs-unitless) / 16);
    --puck-font-size-s: calc(1rem * var(--puck-font-size-s-unitless) / 16);
    --puck-font-size-m: calc(1rem * var(--puck-font-size-m-unitless) / 16);
    --puck-font-size-l: calc(1rem * var(--puck-font-size-l-unitless) / 16);
    --puck-font-size-xl: calc(1rem * var(--puck-font-size-xl-unitless) / 16);
    --puck-font-size-xxl: calc(1rem * var(--puck-font-size-xxl-unitless) / 16);
    --puck-font-size-xxxl: calc( 1rem * var(--puck-font-size-xxxl-unitless) / 16 );
    --puck-font-size-xxxxl: calc( 1rem * var(--puck-font-size-xxxxl-unitless) / 16 );
    --puck-font-size-base: var(--puck-font-size-xs);
    --puck-line-height-reset: 1;
    --puck-line-height-xs: calc( var(--puck-space-m-unitless) / var(--puck-font-size-m-unitless) );
    --puck-line-height-s: calc( var(--puck-space-m-unitless) / var(--puck-font-size-s-unitless) );
    --puck-line-height-m: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xs-unitless) );
    --puck-line-height-l: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xxs-unitless) );
    --puck-line-height-xl: calc( var(--puck-space-m-unitless) / var(--puck-font-size-scale-base-unitless) );
    --puck-line-height-base: var(--puck-line-height-m);
    --puck-fallback-font-stack:
      -apple-system,
      BlinkMacSystemFont,
      Segoe UI,
      Helvetica Neue,
      sans-serif,
      Apple Color Emoji,
      Segoe UI Emoji,
      Segoe UI Symbol;
    --puck-font-family: Inter, var(--puck-fallback-font-stack);
    --puck-font-family-monospaced:
      ui-monospace,
      "Cascadia Code",
      "Source Code Pro",
      Menlo,
      Consolas,
      "DejaVu Sans Mono",
      monospace;
  }
  @supports (font-variation-settings: normal) {
    :root {
      --puck-font-family: InterVariable, var(--puck-fallback-font-stack);
    }
  }
}

/* bundle/core.css */
:root {
  --_puck-styles-loaded: "true";
}
#frame-root {
  height: 1px;
  min-height: 100vh;
}
[data-puck-entry] {
  position: relative;
  z-index: 0;
}

/* bundle/index.css */

/* css-module:/home/runner/work/puck/puck/packages/core/components/ActionBar/styles.module.css/#css-module-data */
._ActionBar_gr1cb_1 {
  align-items: center;
  cursor: default;
  display: flex;
  width: auto;
  padding-top: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-bottom: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-inline-start: var(--puck-actionbar-space-x, 0);
  padding-inline-end: var(--puck-actionbar-space-x, 0);
  border-radius: var(--puck-actionbar-radius, var(--puck-radius-l));
  background: var(--puck-actionbar-color-bg, var(--puck-color-surface-inverse));
  color: var(--puck-color-text-inverse);
  font-family: var(--puck-font-family);
  min-height: 26px;
}
._ActionBar-label_gr1cb_17 {
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  font-size: var(--puck-actionbar-font-size, var(--puck-font-size-xxxs));
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  font-weight: var(--puck-font-weight-medium);
  padding-inline-start: var(--puck-space-2);
  padding-inline-end: var(--puck-space-2);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  text-overflow: ellipsis;
  white-space: nowrap;
}
._ActionBarAction_gr1cb_30 + ._ActionBar-label_gr1cb_17 {
  padding-inline-start: 0;
}
._ActionBar-label_gr1cb_17 + ._ActionBarAction_gr1cb_30 {
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._ActionBar-group_gr1cb_38 {
  align-items: center;
  border-inline-start: var(--puck-border-width-hairline) solid var(--puck-actionbar-color-separator, var(--puck-color-border-inverse));
  display: flex;
  height: 100%;
  padding-inline-start: var(--puck-space-1);
  padding-inline-end: var(--puck-space-1);
}
._ActionBar-group_gr1cb_38:first-of-type {
  border-inline-start: 0;
}
._ActionBar-group_gr1cb_38:empty {
  display: none;
}
._ActionBarAction_gr1cb_30 {
  background: transparent;
  border: none;
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  cursor: pointer;
  padding: var(--puck-actionbar-action-space, 6px);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit), opacity var(--puck-duration-fast) var(--puck-ease-exit);
}
._ActionBarAction--disabled_gr1cb_74 {
  cursor: auto;
  color: var( --puck-actionbar-color-action-disabled, var(--puck-color-text-inverse) );
  opacity: var(--puck-actionbar-opacity-action-disabled, 0.54);
}
._ActionBarAction--grab_gr1cb_83 {
  cursor: grab;
  touch-action: none;
}
._ActionBarAction-icon_gr1cb_88 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}
._ActionBarAction_gr1cb_30 svg {
  max-width: none !important;
}
._ActionBarAction_gr1cb_30:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._ActionBarAction_gr1cb_30:hover:not(._ActionBarAction--disabled_gr1cb_74) {
    color: var( --puck-actionbar-color-action-hover, var(--puck-color-interactive-inverse-hover) );
    opacity: 1;
    transition: none;
  }
}
._ActionBarAction_gr1cb_30:active:not(._ActionBarAction--disabled_gr1cb_74),
._ActionBarAction--active_gr1cb_114 {
  color: var( --puck-actionbar-color-action-active, var(--puck-color-interactive-inverse-active) );
  opacity: 1;
  transition: none;
}
._ActionBar-group_gr1cb_38 * {
  margin: 0;
}
._ActionBar-separator_gr1cb_127 {
  background: var( --puck-actionbar-color-separator, var(--puck-color-border-inverse) );
  margin-inline: var(--puck-space-1);
  width: var( --puck-border-width-hairline );
  height: 100%;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/styles.module.css/#css-module-data */
._InputWrapper_1e4q5_2:not([data-puck-field-group-collapsible]) + ._InputWrapper_1e4q5_2:not([data-puck-field-group-collapsible]) {
  margin-top: var(--puck-space-3);
}
._InputWrapper_1e4q5_2[data-puck-field-group-collapsible]:has(+ ._InputWrapper_1e4q5_2) {
  --_puck-field-group-inset-bottom: var(--puck-space-3);
  --_puck-field-group-collapsed-flush-inset-bottom: calc( var(--puck-space-3) + var(--puck-space-2) );
}
._InputWrapper_1e4q5_2:not([data-puck-field-group-collapsible]) + ._InputWrapper_1e4q5_2[data-puck-field-group-collapsible] {
  --_puck-field-group-inset-top: var(--puck-space-3);
}
._Input-label_1e4q5_21 {
  align-items: center;
  color: var(--puck-field-label-color-text, var(--puck-color-text-secondary));
  display: flex;
  padding-bottom: var(--puck-field-label-space-y, var(--puck-space-3));
  font-size: var(--puck-field-label-font-size, var(--puck-font-size-xxs));
  font-weight: var( --puck-field-label-font-weight, var(--puck-font-weight-semibold) );
}
._Input-labelIcon_1e4q5_33 {
  color: var(--puck-field-label-color-icon, var(--puck-color-text-subtle));
  display: flex;
  margin-inline-end: var(--puck-space-1);
  padding-inline-start: var(--puck-space-1);
}
._Input-disabledIcon_1e4q5_40 {
  color: var(--puck-color-text-muted);
  margin-inline-start: auto;
}
._Input-labelEndIcon_1e4q5_45 {
  color: var(--puck-field-label-color-icon, var(--puck-color-text-subtle));
  display: flex;
  margin-inline-start: auto;
}
._Input-disabledIcon_1e4q5_40 + ._Input-labelEndIcon_1e4q5_45 {
  margin-inline-start: var(--puck-space-1);
}
._Input-input_1e4q5_56 {
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  border-style: solid;
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  color: var(--puck-field-color-text, var(--puck-color-text));
  font-family: inherit;
  font-size: var(--puck-font-size-xs);
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 100%;
  max-width: 100%;
}
@media (min-width: 458px) {
  ._Input-input_1e4q5_56 {
    font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  }
}
._Input-select_1e4q5_88 {
  position: relative;
  width: 100%;
}
select._Input-input_1e4q5_56 {
  appearance: none;
  cursor: pointer;
}
._Input-selectIcon_1e4q5_98 {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  fill: var(--puck-field-color-border, var(--puck-color-border));
  stroke-width: 0;
}
._Input-selectIcon_1e4q5_98:dir(rtl) {
  right: auto;
  left: 12px;
}
@media (hover: hover) and (pointer: fine) {
  ._Input_1e4q5_2:has(> input):hover ._Input-input_1e4q5_56:not([readonly]),
  ._Input_1e4q5_2:has(> textarea):hover ._Input-input_1e4q5_56:not([readonly]) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
  ._Input_1e4q5_2:has(> ._Input-select_1e4q5_88):hover ._Input-input_1e4q5_56:not([disabled]) {
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
  ._Input_1e4q5_2:not(._Input--readOnly_1e4q5_138):has(> ._Input-select_1e4q5_88):hover ._Input-selectIcon_1e4q5_98 {
    fill: var(--puck-field-color-border-hover, var(--puck-color-border-hover));
  }
}
._Input-input_1e4q5_56:focus {
  border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  transition: none;
}
._Input--readOnly_1e4q5_138 > ._Input-input_1e4q5_56,
._Input--readOnly_1e4q5_138 > ._Input-select_1e4q5_88 > select._Input-input_1e4q5_56 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
  cursor: default;
  opacity: 1;
  outline: 0;
  transition: none;
}
._Input--readOnly_1e4q5_138 > ._Input-select_1e4q5_88 > select._Input-input_1e4q5_56 ~ ._Input-selectIcon_1e4q5_98 {
  fill: var(--puck-field-color-text-disabled, var(--puck-color-text-secondary));
}
._Input-radioGroupItems_1e4q5_177 {
  --_puck-field-radio-radius: var(--puck-field-radius, var(--puck-radius-m));
  --_puck-field-radio-border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-radio-border-color: var( --puck-field-color-border, var(--puck-color-border) );
  display: flex;
  border: var(--_puck-field-radio-border-width) solid var(--_puck-field-radio-border-color);
  border-radius: var(--_puck-field-radio-radius);
  flex-wrap: wrap;
}
._Input-radio_1e4q5_177 {
  border-inline-end: var(--_puck-field-radio-border-width) solid var(--_puck-field-radio-border-color);
  flex-grow: 1;
}
._Input-radio_1e4q5_177:first-of-type {
  border-bottom-left-radius: var(--_puck-field-radio-radius);
  border-top-left-radius: var(--_puck-field-radio-radius);
}
._Input-radio_1e4q5_177:first-of-type ._Input-radioInner_1e4q5_206 {
  border-bottom-left-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
  border-top-left-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
}
._Input-radio_1e4q5_177:last-of-type {
  border-bottom-right-radius: var(--_puck-field-radio-radius);
  border-inline-end: 0;
  border-top-right-radius: var(--_puck-field-radio-radius);
}
._Input-radio_1e4q5_177:last-of-type ._Input-radioInner_1e4q5_206 {
  border-bottom-right-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
  border-top-right-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
}
._Input-radioInner_1e4q5_206 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-radio-border-width)) );
  text-align: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Input-radio_1e4q5_177:has(:focus-visible) {
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  outline-offset: var(--puck-border-width-focus);
  position: relative;
}
@media (hover: hover) and (pointer: fine) {
  ._Input-radioInner_1e4q5_206:hover {
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._Input--readOnly_1e4q5_138 ._Input-radioGroupItems_1e4q5_177 {
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._Input--readOnly_1e4q5_138 ._Input-radioInner_1e4q5_206 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text-secondary));
  cursor: default;
}
._Input--readOnly_1e4q5_138 ._Input-radio_1e4q5_177 {
  border-inline-end: var(--_puck-field-radio-border-width) solid var(--puck-field-color-border-disabled, var(--puck-color-border));
}
._Input--readOnly_1e4q5_138 ._Input-radio_1e4q5_177:last-of-type {
  border-inline-end: 0;
}
._Input-radio_1e4q5_177 ._Input-radioInput_1e4q5_288:checked ~ ._Input-radioInner_1e4q5_206 {
  background-color: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  font-weight: var(--puck-font-weight-medium);
}
._Input--readOnly_1e4q5_138 ._Input-radioInput_1e4q5_288:checked ~ ._Input-radioInner_1e4q5_206 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._Input-radio_1e4q5_177 ._Input-radioInput_1e4q5_288 {
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
._Input-checkboxGroupItems_1e4q5_318 {
  display: flex;
  flex-direction: column;
  gap: var(--puck-space-2);
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-style: solid;
  border-width: var(--puck-field-border-width, 1px);
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-space-3);
}
._Input-checkbox_1e4q5_318 {
  align-items: center;
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  display: flex;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  gap: var(--puck-space-2);
}
._Input-checkboxInput_1e4q5_338 {
  --_puck-field-checkbox-color-bg: var( --puck-field-checkbox-color-bg, var(--puck-color-interactive) );
  --_puck-field-checkbox-color-check: var( --puck-field-checkbox-color-check, var(--puck-color-text-inverse) );
  appearance: none;
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  cursor: inherit;
  display: grid;
  flex-shrink: 0;
  height: 16px;
  margin: 0;
  place-content: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 16px;
}
._Input-checkboxInput_1e4q5_338::after {
  border: solid var(--_puck-field-checkbox-color-check);
  border-width: 0 2px 2px 0;
  content: "";
  height: 8px;
  margin-top: -2px;
  transform: rotate(45deg);
  visibility: hidden;
  width: 4px;
}
._Input-checkboxInput_1e4q5_338:checked {
  background-color: var(--_puck-field-checkbox-color-bg);
  border-color: var(--_puck-field-checkbox-color-bg);
}
._Input-checkboxInput_1e4q5_338:checked::after {
  visibility: visible;
}
@media (hover: hover) and (pointer: fine) {
  ._Input-checkbox_1e4q5_318:hover ._Input-checkboxInput_1e4q5_338:not(:checked, :disabled) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
}
._Input-checkboxInput_1e4q5_338:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  outline-offset: var(--puck-border-width-focus);
}
._Input--readOnly_1e4q5_138 ._Input-checkboxInput_1e4q5_338 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._Input--readOnly_1e4q5_138 ._Input-checkboxInput_1e4q5_338:checked {
  background-color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
  border-color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._Input--readOnly_1e4q5_138 ._Input-checkbox_1e4q5_318 {
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
  cursor: default;
}
textarea._Input-input_1e4q5_56 {
  margin-bottom: calc(var(--puck-space-1) * -1);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/fields/ArrayField/styles.module.css/#css-module-data */
._ArrayField_xob4n_5 {
  --_puck-field-array-border-color: var( --puck-field-color-border, var(--puck-color-border) );
  --_puck-field-array-border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-array-radius: var(--puck-field-radius, var(--puck-radius-m));
  --_puck-field-array-radius-inner: calc( var(--_puck-field-array-radius) - var(--_puck-field-array-border-width) );
  display: flex;
  flex-direction: column;
  background: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  border: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  border-radius: var(--_puck-field-array-radius);
}
._ArrayField--isDraggingFrom_xob4n_30 {
  background-color: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  overflow: hidden;
}
._ArrayField-addButton_xob4n_38 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  border: none;
  border-radius: var(--_puck-field-array-radius-inner);
  display: flex;
  color: var(--puck-field-array-add-color-icon, var(--puck-color-interactive));
  justify-content: center;
  cursor: pointer;
  width: 100%;
  margin: 0;
  padding: calc(var(--puck-field-space-y, var(--puck-space-3)) + 2px) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  text-align: left;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ArrayField--hasItems_xob4n_58 > ._ArrayField-addButton_xob4n_38 {
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
._ArrayField-addButton_xob4n_38:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  position: relative;
}
@media (hover: hover) and (pointer: fine) {
  ._ArrayField_xob4n_5:not(._ArrayField--isDraggingFrom_xob4n_30) > ._ArrayField-addButton_xob4n_38:hover {
    background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._ArrayField_xob4n_5:not(._ArrayField--isDraggingFrom_xob4n_30) > ._ArrayField-addButton_xob4n_38:active {
  background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ArrayField-inner_xob4n_93 {
  margin-top: -1px;
}
._ArrayFieldItem_xob4n_101 {
  display: block;
  position: relative;
  border-top-left-radius: var(--_puck-field-array-radius-inner);
  border-top-right-radius: var(--_puck-field-array-radius-inner);
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
}
._ArrayFieldItem--isDragging_xob4n_110 {
  border-top: transparent;
}
._ArrayFieldItem--isExpanded_xob4n_114::before {
  display: none;
}
._ArrayFieldItem--isExpanded_xob4n_114 {
  border-bottom: 0;
  outline-offset: 0px !important;
  outline: var(--_puck-field-array-border-width) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring)) !important;
  z-index: 2;
}
._ArrayFieldItem--isDragging_xob4n_110 {
  outline: var(--puck-border-width-focus) var(--puck-field-color-border-dragging, var(--puck-color-selection-border)) solid !important;
}
._ArrayFieldItem--isDragging_xob4n_110 ._ArrayFieldItem-summary_xob4n_132:active {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
}
._ArrayFieldItem_xob4n_101 + ._ArrayFieldItem_xob4n_101 {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
._ArrayFieldItem-summary_xob4n_132 {
  --_puck-drag-icon-color: var(--puck-field-color-text, var(--puck-color-text));
  --_puck-drag-icon-color-hover: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 2px;
  justify-content: space-between;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  list-style: none;
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  position: relative;
  overflow: hidden;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ArrayFieldItem--noFields_xob4n_167 > ._ArrayFieldItem-summary_xob4n_132 {
  cursor: grab;
}
._ArrayFieldItem_xob4n_101:first-of-type > ._ArrayFieldItem-summary_xob4n_132 {
  border-top-left-radius: var(--_puck-field-array-radius-inner);
  border-top-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayField--addDisabled_xob4n_176 > ._ArrayField-inner_xob4n_93 > ._ArrayFieldItem_xob4n_101:last-of-type:not(._ArrayFieldItem--isExpanded_xob4n_114) > ._ArrayFieldItem-summary_xob4n_132 {
  border-bottom-left-radius: var(--_puck-field-array-radius-inner);
  border-bottom-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayField--addDisabled_xob4n_176 > ._ArrayField-inner_xob4n_93 > ._ArrayFieldItem--isExpanded_xob4n_114:last-of-type {
  border-bottom-left-radius: var(--_puck-field-array-radius-inner);
  border-bottom-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayFieldItem-summary_xob4n_132:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._ArrayFieldItem-summary_xob4n_132:hover {
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._ArrayFieldItem-summary_xob4n_132:active {
  background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ArrayFieldItem--isExpanded_xob4n_114 > ._ArrayFieldItem-summary_xob4n_132 {
  background: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  font-weight: var(--puck-font-weight-semibold);
  transition: none;
}
._ArrayFieldItem-body_xob4n_228 {
  background: var(--puck-field-color-surface, var(--puck-color-surface));
  display: none;
}
._ArrayFieldItem--isExpanded_xob4n_114 > ._ArrayFieldItem-body_xob4n_228 {
  display: block;
}
._ArrayFieldItem-fieldset_xob4n_237 {
  border: none;
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  margin: 0;
  min-width: 0;
  padding: var(--puck-field-space-surface-y, var(--puck-space-4)) var( --puck-field-space-surface-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  --_puck-field-group-guide-width: 0px;
  --_puck-field-group-guide-space: 0px;
}
._ArrayFieldItem-rhs_xob4n_253 {
  display: flex;
  gap: var(--puck-space-1);
  align-items: center;
}
._ArrayFieldItem-actions_xob4n_259 {
  color: var(--puck-color-text-secondary);
  display: flex;
  gap: var(--puck-space-1);
  opacity: 0;
}
._ArrayFieldItem-summary_xob4n_132:focus-within > ._ArrayFieldItem-rhs_xob4n_253 > ._ArrayFieldItem-actions_xob4n_259,
._ArrayFieldItem-summary_xob4n_132:hover > ._ArrayFieldItem-rhs_xob4n_253 > ._ArrayFieldItem-actions_xob4n_259 {
  opacity: 1;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/IconButton/IconButton.module.css/#css-module-data */
._IconButton_1pxxt_1 {
  align-items: center;
  background: var(--puck-iconbutton-color-bg, transparent);
  border: none;
  border-radius: var(--puck-iconbutton-radius, var(--puck-radius-m));
  color: var(--puck-iconbutton-color-icon, currentColor);
  display: flex;
  font-family: var(--puck-font-family);
  justify-content: center;
  padding: var(--puck-iconbutton-space, var(--puck-space-1));
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._IconButton--active_1pxxt_15 {
  color: var( --puck-iconbutton-color-icon-active, var(--puck-color-interactive) );
}
._IconButton_1pxxt_1:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._IconButton_1pxxt_1:hover:not(._IconButton--disabled_1pxxt_28) {
    background: var( --_puck-iconbutton-color-bg-hover, var( --puck-iconbutton-color-bg-hover, var(--puck-color-interactive-neutral-hover) ) );
    color: var( --puck-iconbutton-color-icon-hover, var(--puck-color-interactive) );
    cursor: pointer;
    transition: none;
  }
}
._IconButton_1pxxt_1:active {
  background: var( --puck-iconbutton-color-bg-active, var(--puck-color-interactive-soft) );
  transition: none;
}
._IconButton--disabled_1pxxt_28 {
  color: var( --puck-iconbutton-color-icon-disabled, var(--puck-color-text-subtle) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Loader/styles.module.css/#css-module-data */
@keyframes _loader-animation_1w5zn_1 {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(0.8);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}
._Loader_1w5zn_13 {
  background: transparent;
  border-radius: var(--puck-radius-round);
  border: var(--puck-border-width-focus) solid currentColor;
  border-bottom-color: transparent;
  display: inline-block;
  animation: _loader-animation_1w5zn_1 1s 0s infinite linear;
  animation-fill-mode: both;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DragIcon/styles.module.css/#css-module-data */
._DragIcon_5e515_1 {
  color: var(--_puck-drag-icon-color, var(--puck-color-text-muted));
  cursor: grab;
  padding: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
}
._DragIcon--disabled_5e515_10 {
  cursor: no-drop;
}
@media (hover: hover) and (pointer: fine) {
  ._DragIcon_5e515_1:not(._DragIcon--disabled_5e515_10):hover {
    color: var(--_puck-drag-icon-color-hover, var(--puck-color-focus-ring));
  }
}

/* components/Sortable/styles.css */
[data-dnd-placeholder]:not([data-puck-line-drag] *) * {
  opacity: 0 !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --_puck-field-array-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ExternalInput/styles.module.css/#css-module-data */
._ExternalInput-actions_143vl_1 {
  display: flex;
}
._ExternalInput-button_143vl_5 {
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  justify-content: center;
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  font-weight: var(--puck-font-weight-medium);
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
  position: relative;
  overflow: hidden;
  flex-grow: 1;
  cursor: pointer;
}
._ExternalInput--dataSelected_143vl_34 ._ExternalInput-button_143vl_5 {
  color: var(--puck-field-color-text, var(--puck-color-text));
  display: block;
  border-top-right-radius: 0px;
  border-bottom-right-radius: 0px;
}
._ExternalInput--readOnly_143vl_41 ._ExternalInput-button_143vl_5 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
}
._ExternalInput-detachButton_143vl_48 {
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-bottom-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  background-color: var( --puck-field-external-detach-color-bg, var(--puck-color-surface-subtle) );
  color: var( --puck-field-external-detach-color-text, var(--puck-color-text-muted) );
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  justify-content: center;
  padding: var(--puck-space-2) var(--puck-space-3);
  position: relative;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  margin-inline-start: -1px;
  cursor: pointer;
}
._ExternalInput-button_143vl_5:focus-visible,
._ExternalInput-detachButton_143vl_48:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  z-index: 1;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:hover,
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:hover {
    background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    transition: none;
  }
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:hover {
    color: var( --puck-field-color-text-hover, var(--puck-field-external-detach-color-text, var(--puck-color-text-muted)) );
  }
  ._ExternalInput--dataSelected_143vl_34:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:hover {
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
  }
}
._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:active,
._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:active {
  background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ExternalInputModal_143vl_118 {
  color: var(--puck-color-text);
  display: grid;
  grid-template-rows: min-content minmax(128px, 100%) min-content;
  grid-template-columns: 100%;
  position: relative;
  min-height: 50dvh;
  max-height: 90dvh;
}
._ExternalInputModal-grid_143vl_128 {
  display: flex;
  flex-direction: column;
}
@media (min-width: 458px) {
  ._ExternalInputModal-grid_143vl_128 {
    display: grid;
    grid-template-columns: 100%;
  }
  ._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-grid_143vl_128 {
    grid-template-columns: 25% 75%;
  }
}
._ExternalInputModal-filters_143vl_144 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
}
._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-filters_143vl_144 {
  display: none;
}
@media (min-width: 458px) {
  ._ExternalInputModal-filters_143vl_144 {
    border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
    display: none;
  }
  ._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-filters_143vl_144 {
    display: block;
  }
}
._ExternalInputModal-masthead_143vl_164 {
  background-color: var(--puck-color-surface-subtle);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-5);
  padding: var(--puck-space-5);
}
._ExternalInputModal-tableWrapper_143vl_173 {
  position: relative;
  overflow-x: auto;
  overflow-y: auto;
  flex-grow: 1;
}
._ExternalInputModal-table_143vl_173 {
  border-collapse: unset;
  border-spacing: 0px;
  color: var(--puck-color-text);
  position: relative;
  z-index: 0;
  min-width: 100%;
}
._ExternalInputModal-thead_143vl_189 {
  background-color: var(--puck-color-surface);
  position: sticky;
  top: 0;
  z-index: 1;
}
._ExternalInputModal-th_143vl_189 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-secondary);
  font-weight: var(--puck-font-weight-medium);
  font-size: var(--puck-font-size-xxs);
  padding: var(--puck-space-4) var(--puck-space-5);
}
._ExternalInputModal-td_143vl_204 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border-muted);
  padding: var(--puck-space-4) var(--puck-space-5);
}
._ExternalInputModal-tr_143vl_210 ._ExternalInputModal-td_143vl_204:first-of-type {
  font-weight: var(--puck-font-weight-medium);
  width: 1%;
  white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:hover {
    background: var(--puck-color-interactive-soft-hover);
    color: var(--puck-color-interactive);
    cursor: pointer;
    position: relative;
    margin-inline-start: -5px;
  }
  ._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:hover ._ExternalInputModal-td_143vl_204:first-of-type {
    border-inline-start: var(--puck-border-width-strong) solid var(--puck-color-interactive);
    padding-inline-start: 20px;
  }
}
._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:last-of-type ._ExternalInputModal-td_143vl_204 {
  border-bottom: none;
}
._ExternalInputModal-tableWrapper_143vl_173 {
  display: none;
}
._ExternalInputModal--hasData_143vl_244 ._ExternalInputModal-tableWrapper_143vl_173 {
  display: block;
}
._ExternalInputModal-loadingBanner_143vl_248 {
  display: none;
  background-color: color-mix(in srgb, var(--puck-color-surface) 90%, transparent);
  padding: 64px;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
._ExternalInputModal--isLoading_143vl_265 ._ExternalInputModal-loadingBanner_143vl_248 {
  display: flex;
}
._ExternalInputModal-searchForm_143vl_269 {
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-3);
  flex-grow: 1;
}
@media (min-width: 458px) {
  ._ExternalInputModal-searchForm_143vl_269 {
    flex-wrap: nowrap;
  }
}
._ExternalInputModal-search_143vl_269 {
  display: flex;
  background: var(--puck-color-surface);
  border-width: var(--puck-border-width-regular);
  border-style: solid;
  border-color: var(--puck-color-border);
  border-radius: var(--puck-radius-m);
  flex-grow: 1;
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ExternalInputModal-search_143vl_269:focus-within {
  border-color: var(--puck-color-border-hover);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-search_143vl_269:hover {
    border-color: var(--puck-color-border-hover);
    transition: none;
  }
}
._ExternalInputModal-searchIcon_143vl_306 {
  align-items: center;
  background: var(--puck-color-surface-subtle);
  border-bottom-left-radius: var(--puck-radius-m);
  border-top-left-radius: var(--puck-radius-m);
  border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-subtle);
  display: flex;
  justify-content: center;
  padding: var(--puck-space-3) calc(var(--puck-space-4) - var(--puck-border-width-regular));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ExternalInputModal-search_143vl_269:focus-within ._ExternalInputModal-searchIcon_143vl_306 {
  color: var(--puck-color-text-secondary);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-search_143vl_269:hover ._ExternalInputModal-searchIcon_143vl_306 {
    color: var(--puck-color-text-secondary);
    transition: none;
  }
}
._ExternalInputModal-searchIconText_143vl_333 {
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
._ExternalInputModal-searchInput_143vl_343 {
  border: none;
  border-radius: var(--puck-radius-m);
  background: var(--puck-color-surface);
  font-family: inherit;
  font-size: var(--puck-font-size-xxs);
  padding: var(--puck-space-3) calc(var(--puck-space-4) - var(--puck-border-width-regular));
  width: 100%;
}
._ExternalInputModal-searchInput_143vl_343:focus {
  outline: 0;
}
._ExternalInputModal-searchActions_143vl_358 {
  display: flex;
  gap: var(--puck-space-2);
  height: 44px;
  width: 100%;
}
@media (min-width: 458px) {
  ._ExternalInputModal-searchActions_143vl_358 {
    width: auto;
  }
}
._ExternalInputModal-searchActionIcon_143vl_371 {
  align-self: center;
}
._ExternalInputModal-footerContainer_143vl_375 {
  background-color: var(--puck-color-surface-subtle);
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-secondary);
  padding: var(--puck-space-4);
}
._ExternalInputModal-footer_143vl_375 {
  font-weight: var(--puck-font-weight-medium);
  font-size: var(--puck-font-size-xxs);
  text-align: right;
}
._ExternalInputModal-field_143vl_388 {
  color: var(--puck-color-text-secondary);
  margin: var(--puck-space-4);
  margin-bottom: var(--puck-space-3);
  display: block;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Modal/styles.module.css/#css-module-data */
._Modal_g5xob_1 {
  background: var(--puck-color-overlay-backdrop);
  display: none;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 1;
  padding: 32px;
}
._Modal--isOpen_g5xob_15 {
  display: flex;
}
._Modal-inner_g5xob_19 {
  width: 100%;
  max-width: 1024px;
  border-radius: var(--puck-radius-l);
  overflow: hidden;
  background: var(--puck-color-surface);
  display: flex;
  flex-direction: column;
  max-height: 90dvh;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Heading/styles.module.css/#css-module-data */
._Heading_97eh4_1 {
  display: block;
  color: var(--_puck-heading-color, var(--puck-color-text));
  font-weight: var(--puck-font-weight-bold);
  margin: 0;
}
._Heading_97eh4_1 b {
  font-weight: var(--puck-font-weight-bold);
}
._Heading--xxxxl_97eh4_12 {
  font-size: var(--puck-font-size-xxxxl);
  letter-spacing: var(--puck-letter-spacing-heading);
  font-weight: var(--puck-font-weight-heavy);
}
._Heading--xxxl_97eh4_18 {
  font-size: var(--puck-font-size-xxxl);
}
._Heading--xxl_97eh4_22 {
  font-size: var(--puck-font-size-xxl);
}
._Heading--xl_97eh4_26 {
  font-size: var(--puck-font-size-xl);
}
._Heading--l_97eh4_30 {
  font-size: var(--puck-font-size-l);
}
._Heading--m_97eh4_34 {
  font-size: var(--puck-font-size-m);
}
._Heading--s_97eh4_38 {
  font-size: var(--puck-font-size-s);
}
._Heading--xs_97eh4_42 {
  font-size: var(--puck-font-size-xs);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Button/Button.module.css/#css-module-data */
._Button_oe4qj_1 {
  --_puck-button-default-space-x: 20px;
  --_puck-button-default-font-size: var(--puck-font-size-xxs);
  --_puck-button-default-font-weight: var(--puck-font-weight-regular);
  --_puck-button-default-color-bg-disabled: var(--puck-color-bg-disabled);
  --_puck-button-default-color-text-disabled: var(--puck-color-text-disabled);
  appearance: none;
  background: none;
  border: var(--puck-border-width-regular) solid transparent;
  border-radius: var(--puck-button-radius, var(--puck-radius-m));
  color: var(--puck-color-text-inverse);
  display: inline-flex;
  align-items: center;
  gap: var(--puck-space-2);
  letter-spacing: var(--puck-letter-spacing-ui);
  font-family: var(--puck-font-family);
  box-sizing: border-box;
  line-height: 1;
  text-align: center;
  text-decoration: none;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  cursor: pointer;
  white-space: nowrap;
  margin: 0;
}
._Button_oe4qj_1:hover,
._Button_oe4qj_1:active {
  transition: none;
}
._Button--medium_oe4qj_34 {
  min-height: 34px;
  padding-bottom: var( --puck-button-medium-space-y, calc(var(--puck-space-2) - var(--puck-border-width-regular)) );
  padding-inline-start: var( --puck-button-medium-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-inline-end: var( --puck-button-medium-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-top: var( --puck-button-medium-space-y, calc(var(--puck-space-2) - var(--puck-border-width-regular)) );
  font-weight: var( --puck-button-medium-font-weight, var(--_puck-button-default-font-weight) );
  font-size: var( --puck-button-medium-font-size, var(--_puck-button-default-font-size) );
}
._Button--large_oe4qj_62 {
  padding-bottom: var( --puck-button-large-space-y, calc(var(--puck-space-3) - var(--puck-border-width-regular)) );
  padding-inline-start: var( --puck-button-large-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-inline-end: var( --puck-button-large-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-top: var( --puck-button-large-space-y, calc(var(--puck-space-3) - var(--puck-border-width-regular)) );
  font-weight: var( --puck-button-large-font-weight, var(--_puck-button-default-font-weight) );
  font-size: var( --puck-button-large-font-size, var(--_puck-button-default-font-size) );
}
._Button-icon_oe4qj_89 {
  margin-top: 2px;
}
._Button--primary_oe4qj_93 {
  background: var( --puck-button-primary-color-bg, var(--puck-color-interactive) );
  border-color: var(--puck-button-primary-color-border, transparent);
  color: var(--puck-button-primary-color-text, var(--puck-color-text-inverse));
}
._Button_oe4qj_1:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Button--primary_oe4qj_93:hover {
    background-color: var( --puck-button-primary-color-bg-hover, var(--puck-color-interactive-hover) );
  }
}
._Button--primary_oe4qj_93:active {
  background-color: var( --puck-button-primary-color-bg-active, var(--puck-color-interactive-active) );
}
._Button--primary_oe4qj_93._Button--disabled_oe4qj_123,
._Button--primary_oe4qj_93._Button--disabled_oe4qj_123:hover {
  background-color: var( --puck-button-primary-color-bg-disabled, var(--_puck-button-default-color-bg-disabled) );
  color: var( --puck-button-primary-color-text-disabled, var(--_puck-button-default-color-text-disabled) );
}
._Button--secondary_oe4qj_135 {
  background: var(--puck-button-secondary-color-bg, transparent);
  border-color: var(--puck-button-secondary-color-border, currentColor);
  color: var(--puck-button-secondary-color-text, currentColor);
}
@media (hover: hover) and (pointer: fine) {
  ._Button--secondary_oe4qj_135:hover {
    background-color: var( --puck-button-secondary-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var(--puck-button-secondary-color-text, var(--puck-color-text));
  }
}
._Button--secondary_oe4qj_135:active {
  background-color: var( --puck-button-secondary-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-button-secondary-color-text, var(--puck-color-text));
}
._Button--secondary_oe4qj_135._Button--disabled_oe4qj_123,
._Button--secondary_oe4qj_135._Button--disabled_oe4qj_123:hover {
  background-color: var( --puck-button-secondary-color-bg-disabled, var(--_puck-button-default-color-bg-disabled) );
  color: var( --puck-button-secondary-color-text-disabled, var(--_puck-button-default-color-text-disabled) );
}
._Button--flush_oe4qj_171 {
  border-radius: var(--puck-radius-none);
}
._Button--disabled_oe4qj_123:hover {
  cursor: not-allowed;
}
._Button--fullWidth_oe4qj_179 {
  justify-content: center;
  width: 100%;
}
._Button-spinner_oe4qj_184 {
  padding-inline-start: var(--puck-space-2);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/styles.module.css/#css-module-data */
._RichTextMenu_1ve2j_1 {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
}
._RichTextMenu--form_1ve2j_7 {
  border-top-left-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-field-richtext-menu-space-y, 6px) var(--puck-field-richtext-menu-space-x, 6px);
  background-color: var( --puck-field-richtext-menu-color-bg, var(--puck-color-surface-subtle) );
  position: relative;
  scrollbar-width: none;
  overflow-x: auto;
}
._RichTextMenu-group_1ve2j_21 {
  display: flex;
  align-items: space-between;
  flex-direction: row;
  flex-wrap: nowrap;
  padding-inline: 6px;
  gap: 2px;
  position: relative;
}
._RichTextMenu-group_1ve2j_21:first-of-type {
  padding-left: 0;
}
._RichTextMenu-group_1ve2j_21:last-of-type {
  padding-right: 0;
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 {
  color: var(--puck-color-text-inverse);
  gap: 0px;
  flex-wrap: nowrap;
}
._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-regular) solid var( --puck-field-richtext-menu-color-separator, var(--puck-color-border-muted) );
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-hairline) solid var(--puck-color-border-inverse);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/components/Control/styles.module.css/#css-module-data */
._Control_id4pm_1 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Control--inline_id4pm_6 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Select/styles.module.css/#css-module-data */
._Select_1n4iv_1 {
  position: relative;
  z-index: 1;
}
._Select-buttonInner_1n4iv_6 {
  align-items: center;
  display: flex;
}
._Select-buttonIcon_1n4iv_11 {
  align-items: center;
  display: flex;
  justify-content: center;
}
._Select--standalone_1n4iv_17 ._Select-buttonIcon_1n4iv_11 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Select--actionBar_1n4iv_22 ._Select-buttonIcon_1n4iv_11 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}
._Select-items_1n4iv_27 {
  background: var(--puck-color-surface);
  border: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-radius: var(--puck-radius-l);
  margin: 10px 8px;
  margin-left: 0;
  padding: var(--puck-space-1);
  z-index: 2;
  list-style: none;
}
._SelectItem_1n4iv_38 {
  background: transparent;
  border-radius: var(--puck-radius-m);
  border: none;
  color: var(--puck-color-text-secondary);
  cursor: pointer;
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  font-size: var(--puck-font-size-xxs);
  margin: 0;
  padding: var(--puck-space-2) var(--puck-space-3);
  width: 100%;
}
._SelectItem--isSelected_1n4iv_53 {
  background: var(--puck-color-interactive-soft);
  color: var(--puck-color-interactive);
  font-weight: var(--puck-font-weight-medium);
}
._SelectItem--isSelected_1n4iv_53 ._SelectItem-icon_1n4iv_59 {
  color: var(--puck-color-interactive);
}
._SelectItem_1n4iv_38:hover {
  background: var(--puck-color-interactive-soft);
  color: var(--puck-color-interactive);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextEditor/styles.module.css/#css-module-data */
._RichTextEditor_5wzos_1 .ProseMirror {
  white-space: pre-wrap;
  word-wrap: break-word;
  cursor: text;
  outline: none;
  position: relative;
}
._RichTextEditor_5wzos_1 .rich-text * {
  white-space: pre-wrap;
  user-select: auto;
  -webkit-user-select: auto;
}
._RichTextEditor_5wzos_1 .rich-text blockquote {
  margin: 1em 0;
  padding: 0 1em;
  border-left: var(--puck-border-width-strong) solid var(--puck-color-border);
}
._RichTextEditor_5wzos_1 .rich-text code {
  background-color: var(--puck-color-surface-muted);
  padding: var(--puck-space-1) var(--puck-space-2);
  border-radius: var(--puck-radius-m);
}
._RichTextEditor_5wzos_1 .rich-text p:empty::before {
  content: "\\a0";
}
._RichTextEditor_5wzos_1 .rich-text pre code {
  display: block;
  padding: var(--puck-space-2) var(--puck-space-3);
}
._RichTextEditor_5wzos_1 .rich-text > *:first-child,
._RichTextEditor_5wzos_1 .ProseMirror > *:first-child,
._RichTextEditor_5wzos_1 .rich-text * p:first-of-type {
  margin-top: 0;
}
._RichTextEditor_5wzos_1 .rich-text > *:last-child,
._RichTextEditor_5wzos_1 .ProseMirror > *:last-child,
._RichTextEditor_5wzos_1 .rich-text * p:last-of-type {
  margin-bottom: 0;
}
._RichTextEditor--editor_5wzos_50 {
  color: var(--puck-field-color-text, var(--puck-color-text));
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  border-style: solid;
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  font-family: inherit;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  resize: vertical;
  text-align: initial;
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 100%;
  max-width: 100%;
  min-height: 128px;
}
._RichTextEditor--editor_5wzos_50 .rich-text {
  flex-grow: 1;
}
._RichTextEditor--editor_5wzos_50 .rich-text:not(:has(.ProseMirror)),
._RichTextEditor--editor_5wzos_50 .rich-text .ProseMirror {
  height: 100%;
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
}
._RichTextEditor--editor_5wzos_50 .rich-text ul,
._RichTextEditor--editor_5wzos_50 .rich-text ol {
  padding-left: var(--puck-space-5);
}
._RichTextEditor--editor_5wzos_50 .rich-text li {
  line-height: 1.5;
}
._RichTextEditor--editor_5wzos_50 .rich-text p {
  margin-block: var(--puck-space-3);
}
._RichTextEditor--editor_5wzos_50 .rich-text ul {
  list-style: disc;
}
._RichTextEditor--editor_5wzos_50 .rich-text ol {
  list-style: decimal;
}
._RichTextEditor--editor_5wzos_50:focus-within {
  border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._RichTextEditor--editor_5wzos_50:hover:not(._RichTextEditor--disabled_5wzos_123) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 {
  background: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .rich-text:not(:has(.ProseMirror)),
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .rich-text .ProseMirror {
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .ProseMirror[contenteditable=false] {
  cursor: default;
}
._RichTextEditor_5wzos_1:not(:focus-within):not(._RichTextEditor--isActive_5wzos_159) .ProseMirror ::selection {
  background-color: transparent;
}
._RichTextEditor-menu_5wzos_165 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border-muted);
  position: sticky;
  top: 0;
  z-index: 1;
}
._RichTextEditor--disabled_5wzos_123 ._RichTextEditor-menu_5wzos_165 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/FieldGroup/styles.module.css/#css-module-data */
._FieldGroup-box_gwfyv_1 {
  display: flex;
  flex-direction: column;
  margin: 0 var(--_puck-field-group-inset-x, 0px) var(--_puck-field-group-inset-bottom, 0px);
}
._FieldGroup-box--card_gwfyv_9 {
  background-color: var(--puck-field-color-surface, var(--puck-color-surface));
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
}
._FieldGroup-fieldset_gwfyv_16 {
  border: none;
  margin: 0;
  min-width: 0;
  padding: 0;
  --_puck-field-group-inset-x: 0px;
  --_puck-field-group-inset-top: 0px;
  --_puck-field-group-inset-bottom: 0px;
  --_puck-field-group-collapsed-flush-inset-bottom: 0px;
  --_puck-field-group-guide-width: 0px;
  --_puck-field-group-guide-space: 0px;
}
._FieldGroup-box--card_gwfyv_9 > ._FieldGroup-fieldset_gwfyv_16 {
  padding: var(--puck-field-space-surface-y, var(--puck-space-4)) var( --puck-field-space-surface-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
}
._FieldGroup-box--flush_gwfyv_42:not(:first-child) {
  margin-top: var(--puck-space-2);
}
._FieldGroup-box--flush_gwfyv_42 > ._FieldGroup-fieldset_gwfyv_16 {
  --_puck-field-group-guide-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-group-guide-space: var(--puck-space-3);
}
._FieldGroup-box--flush_gwfyv_42 {
  border-inline-start: var(--_puck-field-group-guide-width, 0px) solid var(--puck-color-border-muted);
  padding-inline-start: var(--_puck-field-group-guide-space, 0px);
}
._FieldGroup-fieldset_gwfyv_16 > :not([data-puck-field-group-collapsible]) + :not([data-puck-field-group-collapsible]) {
  margin-top: var(--puck-space-3);
}
._FieldGroup-fieldset_gwfyv_16 > [data-puck-field-group-collapsible]:not(:last-child) {
  --_puck-field-group-inset-bottom: var(--puck-space-3);
  --_puck-field-group-collapsed-flush-inset-bottom: calc( var(--puck-space-3) + var(--puck-space-2) );
}
._FieldGroup-fieldset_gwfyv_16 > :not([data-puck-field-group-collapsible]) + [data-puck-field-group-collapsible] {
  --_puck-field-group-inset-top: var(--puck-space-3);
}
._FieldGroup--collapsed_gwfyv_85 {
  --puck-field-label-space-y: 0;
}
._FieldGroup--expanded_gwfyv_90 {
  display: flow-root;
}
._FieldGroup-toggle_gwfyv_94 {
  appearance: none;
  background: none;
  border: none;
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  color: inherit;
  cursor: pointer;
  display: block;
  font: inherit;
  margin: 0;
  padding: var(--_puck-field-group-inset-top, 0px) var(--_puck-field-group-inset-x, 0px) var(--_puck-field-group-inset-bottom, 0px);
  text-align: start;
  width: 100%;
}
._FieldGroup--expanded_gwfyv_90 > ._FieldGroup-toggle_gwfyv_94 {
  padding-bottom: 0;
}
._FieldGroup--flush_gwfyv_119._FieldGroup--collapsed_gwfyv_85 > ._FieldGroup-toggle_gwfyv_94 {
  padding-bottom: var( --_puck-field-group-collapsed-flush-inset-bottom, var(--_puck-field-group-inset-bottom, 0px) );
}
._FieldGroup-toggle_gwfyv_94:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._FieldGroup-toggle_gwfyv_94:hover {
    --puck-field-label-color-text: var(--puck-color-text);
    --puck-field-label-color-icon: var(--puck-color-text);
  }
}
._FieldGroup-toggleIcon_gwfyv_138 {
  display: flex;
}
._FieldGroup--expanded_gwfyv_90 > ._FieldGroup-toggle_gwfyv_94 ._FieldGroup-toggleIcon_gwfyv_138 {
  transform: rotate(180deg);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Tabs/styles.module.css/#css-module-data */
._Tabs-list_x7mqh_1,
._Tabs-list_x7mqh_1 * {
  box-sizing: border-box;
}
._Tabs-list_x7mqh_1 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: flex;
  overflow-x: auto;
  padding: var(--puck-space-2);
  gap: var(--puck-space-1);
}
._Tabs-tab_x7mqh_14 {
  appearance: none;
  background: var(--puck-fieldtabs-color-bg, none);
  border: none;
  border-radius: var(--puck-fieldtabs-radius, var(--puck-radius-m));
  color: var(--puck-fieldtabs-color-text, var(--puck-color-text-secondary));
  cursor: pointer;
  flex-shrink: 0;
  font: inherit;
  font-size: var(--puck-fieldtabs-font-size, var(--puck-font-size-xxxs));
  font-weight: var( --puck-fieldtabs-font-weight, var(--puck-font-weight-medium) );
  padding: var(--puck-fieldtabs-space, var(--puck-space-2));
  white-space: nowrap;
}
._Tabs-tab--selected_x7mqh_32 {
  background: var( --puck-fieldtabs-color-bg-selected, var(--puck-color-interactive-soft) );
  color: var( --puck-fieldtabs-color-text-selected, var(--puck-color-interactive) );
}
._Tabs-tab_x7mqh_14:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Tabs-tab_x7mqh_14:not(._Tabs-tab--selected_x7mqh_32):hover {
    background: var( --puck-fieldtabs-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var( --puck-fieldtabs-color-text-hover, var(--puck-color-text-secondary) );
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Drawer/styles.module.css/#css-module-data */
._Drawer_1n90m_1 {
  display: flex;
  flex-direction: column;
  font-family: var(--puck-font-family);
  gap: var(--puck-space-3);
}
._Drawer-draggable_1n90m_8 {
  position: relative;
}
._Drawer-draggableBg_1n90m_12 {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  z-index: -1;
}
._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-drawer-item-color-bg, var(--puck-color-surface));
  color: var(--puck-drawer-item-color-text, var(--puck-color-text));
  cursor: grab;
  padding: var(--puck-drawer-item-space, var(--puck-space-3));
  display: flex;
  border: var(--puck-drawer-item-border-width, var(--puck-border-width-regular)) var(--puck-drawer-item-color-border, var(--puck-color-border)) solid;
  border-radius: var(--puck-drawer-item-radius, var(--puck-radius-m));
  font-size: var(--puck-drawer-item-font-size, var(--puck-font-size-xxs));
  justify-content: space-between;
  align-items: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._DrawerItem--disabled_1n90m_38 ._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-color-surface-muted);
  color: var(--puck-color-text-muted);
  cursor: not-allowed;
}
._DrawerItem_1n90m_22:focus-visible {
  outline: 0;
}
._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:focus-visible ._DrawerItem-draggable_1n90m_22 {
  border-radius: var(--puck-radius-m);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:not(._DrawerItem--disabled_1n90m_38) ._DrawerItem-draggable_1n90m_22:hover {
    background-color: var( --puck-drawer-item-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-drawer-item-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._DrawerItem-name_1n90m_72 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DraggableComponent/styles.module.css/#css-module-data */
._DraggableComponent_ckmoo_1 {
  position: absolute;
  pointer-events: none;
}
._DraggableComponent_ckmoo_1[popover] {
  opacity: 0.75 !important;
  background: transparent;
  border: 0;
  bottom: auto;
  color: inherit;
  margin: 0;
  overflow: visible;
  padding: 0;
  right: auto;
}
._DraggableComponent-overlayWrapper_ckmoo_19 {
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  pointer-events: none;
  box-sizing: border-box;
  z-index: 1;
}
._DraggableComponent-overlay_ckmoo_19 {
  cursor: pointer;
  height: 100%;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DraggableComponent_ckmoo_1:focus-visible > ._DraggableComponent-overlayWrapper_ckmoo_19 {
  outline: var(--puck-border-width-regular) solid var(--puck-color-focus-ring);
}
._DraggableComponent-loadingOverlay_ckmoo_51 {
  background: var(--puck-color-surface);
  color: var(--puck-color-text);
  border-radius: var(--puck-radius-m);
  display: flex;
  padding: var(--puck-space-2);
  top: var(--puck-space-2);
  right: var(--puck-space-2);
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
  z-index: 1;
}
._DraggableComponent--hover_ckmoo_67 > ._DraggableComponent-overlayWrapper_ckmoo_19 > ._DraggableComponent-overlay_ckmoo_19 {
  background: var( --puck-slot-component-color-overlay, var(--puck-color-selection-bg) );
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
}
._DraggableComponent--isSelected_ckmoo_85 > ._DraggableComponent-overlayWrapper_ckmoo_19 > ._DraggableComponent-overlay_ckmoo_19 {
  outline-color: var( --puck-slot-component-color-border-selected, var(--puck-color-selection-border) );
}
._DraggableComponent_ckmoo_1:has(._DraggableComponent--hover_ckmoo_67 > ._DraggableComponent-overlayWrapper_ckmoo_19) > ._DraggableComponent-overlayWrapper_ckmoo_19 {
  display: none;
}
._DraggableComponent-actionsOverlay_ckmoo_102 {
  position: sticky;
  opacity: 0;
  pointer-events: none;
  z-index: 2;
}
._DraggableComponent--isSelected_ckmoo_85 ._DraggableComponent-actionsOverlay_ckmoo_102 {
  opacity: 1;
  pointer-events: auto;
}
._DraggableComponent-actions_ckmoo_102 {
  position: absolute;
  width: auto;
  cursor: grab;
  display: flex;
  box-sizing: border-box;
  transform-origin: right top;
  min-height: 36px;
}
._DraggableComponent-actionsAction_ckmoo_124 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* components/DraggableComponent/styles.css */
[data-puck-component] * {
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-component] {
  cursor: grab;
  pointer-events: auto !important;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-dropzone] {
  pointer-events: auto !important;
}
[data-puck-disabled] {
  cursor: pointer;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) *,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::after,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::before {
  opacity: 0 !important;
}
[data-puck-line-drag] [data-dnd-placeholder] {
  opacity: 0.4 !important;
  outline: none !important;
  transition: none !important;
}
[data-puck-line-drag] [data-dnd-dragging][data-puck-component] {
  opacity: 0.9 !important;
}
[data-dnd-dragging][data-puck-component] {
  pointer-events: none !important;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var(--puck-slot-component-color-border-dragging, var(--puck-color-azure-09)) solid !important;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1) !important;
}
[data-dnd-dragging][data-puck-component] > :first-child {
  margin-top: 0 !important;
}
[data-dnd-dragging][data-puck-component] > :last-child {
  margin-bottom: 0 !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DropZone/styles.module.css/#css-module-data */
._DropZone_wc2ks_1 {
  position: relative;
  height: 100%;
  min-height: var(--puck-slot-min-empty-height);
  outline-offset: calc(var(--puck-slot-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DropZone--hasChildren_wc2ks_11 {
  min-height: 0;
}
._DropZone_wc2ks_1:empty {
  min-height: var(--puck-slot-min-empty-height);
}
[data-puck-entry]:not([data-puck-dragging]) ._DropZone_wc2ks_1 {
  transition: min-height var(--puck-duration-medium) var(--puck-ease-exit);
}
._DropZone--isAreaSelected_wc2ks_24,
._DropZone--hoveringOverArea_wc2ks_25:not(._DropZone--isRootZone_wc2ks_25) {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1:empty {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone-item_wc2ks_39 {
  position: relative;
}
._DropZone-linePlaceholder_wc2ks_43 {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-line-placeholder) );
  border-radius: calc(var(--puck-line-placeholder-width, 2px) / 2);
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropZone-hitbox_wc2ks_55 {
  position: absolute;
  bottom: calc(var(--puck-space-3) * -1);
  height: var(--puck-space-5);
  width: 100%;
  z-index: 1;
}
[data-puck-dragging] ._DropZone--isEnabled_wc2ks_63 {
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1 > *:not([data-puck-component]):not([data-puck-line-placeholder]) {
  opacity: 0;
}
body:has(._DropZone--isAnimating_wc2ks_74:empty) [data-puck-overlay] {
  opacity: 0 !important;
}

/* lib/overlay-portal/styles.css */
[data-puck-overlay-portal],
[data-puck-overlay-portal] * {
  pointer-events: auto !important;
}
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal],
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal] * {
  pointer-events: none !important;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:hover {
  outline: 2px var(--puck-color-azure-09, #cfdff0) dashed;
  outline-offset: 2px;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:focus-within {
  outline: 2px var(--puck-color-azure-07, #88b0da) dashed;
  outline-offset: 2px;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/InlineTextField/styles.module.css/#css-module-data */
._InlineTextField_blawx_1 {
  cursor: text;
  display: inline-block;
  white-space: pre-wrap;
  text-decoration: inherit;
  overflow-wrap: inherit;
}
[data-dnd-dragging] ._InlineTextField_blawx_1 {
  cursor: none;
  caret-color: transparent;
}
[data-dnd-dragging] ._InlineTextField_blawx_1::selection {
  display: none;
}
._InlineTextField_blawx_1:empty::before {
  content: attr(data-placeholder);
  opacity: 0.5;
  pointer-events: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Fields/styles.module.css/#css-module-data */
._PuckFields_1tz2l_1 {
  position: relative;
  font-family: var(--puck-font-family);
}
._PuckFields--isLoading_1tz2l_6 {
  min-height: 48px;
}
._PuckFields-loadingOverlay_1tz2l_10 {
  background: var(--puck-color-surface);
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  height: 100%;
  width: 100%;
  top: 0px;
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
}
._PuckFields-loadingOverlayInner_1tz2l_25 {
  display: flex;
  padding: var(--puck-space-4);
  position: sticky;
  top: 0;
}
._PuckFields-field_1tz2l_32 * {
  box-sizing: border-box;
}
._PuckFields-rows_1tz2l_37 {
  display: contents;
}
._PuckFields--wrapFields_1tz2l_41 ._PuckFields-rows_1tz2l_37 > * {
  color: var(--puck-color-text-secondary);
  padding: var(--puck-space-4);
}
._PuckFields--wrapFields_1tz2l_41 ._PuckFields-rows_1tz2l_37 > :not([data-puck-tab-marker]) ~ :not([data-puck-tab-marker]) {
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
}
._PuckFields--wrapFields_1tz2l_41 ._PuckFields-rows_1tz2l_37 > [data-puck-field-group-collapsible] {
  padding: 0;
  --_puck-field-group-inset-x: var(--puck-space-4);
  --_puck-field-group-inset-top: var(--puck-space-4);
  --_puck-field-group-inset-bottom: var(--puck-space-4);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ComponentList/styles.module.css/#css-module-data */
._ComponentList_htktj_1 {
  max-width: 100%;
}
._ComponentList--isExpanded_htktj_5 + ._ComponentList_htktj_1 {
  margin-top: var(--puck-space-3);
}
._ComponentList-content_htktj_9 {
  display: none;
}
._ComponentList--isExpanded_htktj_5 > ._ComponentList-content_htktj_9 {
  display: block;
}
._ComponentList-title_htktj_17 {
  background-color: transparent;
  border: 0;
  color: var(--puck-drawer-category-color-text, var(--puck-color-text-muted));
  cursor: pointer;
  display: flex;
  font: inherit;
  font-size: var(--puck-drawer-category-font-size, var(--puck-font-size-xxxs));
  list-style: none;
  margin-bottom: 6px;
  padding: var(--puck-drawer-category-space, var(--puck-space-2));
  text-transform: uppercase;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  gap: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  width: 100%;
}
._ComponentList-title_htktj_17:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._ComponentList-title_htktj_17:hover {
    background-color: var( --puck-drawer-category-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var( --puck-drawer-category-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._ComponentList-title_htktj_17:active {
  background-color: var( --puck-drawer-category-color-bg-active, var(--puck-color-interactive-subtle) );
  transition: none;
}
._ComponentList-titleIcon_htktj_63 {
  margin-inline-start: auto;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Preview/styles.module.css/#css-module-data */
._PuckPreview_zbic3_1 {
  position: relative;
  height: 100%;
}
._PuckPreview-frame_zbic3_6 {
  border: none;
  height: 100%;
  width: 100%;
}
._PuckPreview-frame_zbic3_6[data-puck-outline-dragging] {
  pointer-events: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/drop-line/styles.module.css/#css-module-data */
._DropLine_eyz3q_2 {
  background: var(--_puck-outline-color-drop-indicator);
  border-radius: calc(var(--_puck-outline-drop-indicator-size) / 2);
  height: var(--_puck-outline-drop-indicator-size);
  inset-inline: 0;
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropLine--top_eyz3q_12 {
  top: 0;
}
._DropLine--bottom_eyz3q_16 {
  bottom: 0;
}
._DropLine--top_eyz3q_12._DropLine--outset_eyz3q_20 {
  top: calc(-1 * var(--_puck-outline-drop-indicator-size));
}
._DropLine--bottom_eyz3q_16._DropLine--outset_eyz3q_20 {
  bottom: calc(-1 * var(--_puck-outline-drop-indicator-size));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/empty-zone-placeholder/styles.module.css/#css-module-data */
._LayerTree-helper_1m7e4_2 {
  color: var(--puck-outline-color-text-helper, var(--puck-color-text-subtle));
  padding-top: var(--puck-space-1);
  padding-bottom: var(--puck-space-1);
  padding-inline-start: var(--_puck-outline-label-indent);
  border: var(--_puck-outline-border-width) solid transparent;
}
._LayerTree-helperRoot_1m7e4_11 {
  padding-inline-start: var(--puck-space-3);
}
._LayerTree-helper_1m7e4_2[data-puck-drop-target] {
  position: relative;
  overflow: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer/styles.module.css/#css-module-data */
._Layer_onfgu_1 {
  position: relative;
  border: var(--_puck-outline-border-width) solid transparent;
  border-radius: var(--_puck-outline-radius);
}
._Layer-inner_onfgu_8 {
  align-items: center;
  border: var(--_puck-outline-border-width) solid transparent;
  border-radius: var(--_puck-outline-radius);
  cursor: pointer;
  display: flex;
  position: relative;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Layer--isSortable_onfgu_18 > ._Layer-inner_onfgu_8 {
  cursor: grab;
}
._Layer-content_onfgu_22 {
  display: flex;
  gap: var(--puck-space-4);
  flex: 1 1 auto;
  min-width: 0;
}
._Layer-clickable_onfgu_29 {
  align-items: center;
  background: none;
  border: 0;
  border-radius: var(--_puck-outline-radius);
  color: inherit;
  cursor: inherit;
  display: flex;
  flex: 1 1 auto;
  font: inherit;
  min-width: 0;
  padding: 0;
}
[data-puck-dnd-disabled] ._Layer-inner_onfgu_8,
[data-puck-dnd-disabled] ._Layer-clickable_onfgu_29 {
  cursor: pointer;
}
._Layer-clickable_onfgu_29:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  position: relative;
  z-index: 1;
}
._Layer-caret_onfgu_57 {
  visibility: hidden;
  display: flex;
  flex-shrink: 0;
}
._Layer-caret_onfgu_57 svg {
  height: var(--_puck-outline-caret-size);
  width: var(--_puck-outline-caret-size);
}
._Layer--containsZone_onfgu_68 > ._Layer-inner_onfgu_8 > ._Layer-content_onfgu_22 {
  font-weight: var(--puck-font-weight-bold);
}
._Layer--containsZone_onfgu_68 > ._Layer-inner_onfgu_8 > ._Layer-caret_onfgu_57 {
  visibility: visible;
}
._Layer-title_onfgu_76 {
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  overflow-x: hidden;
  margin: var(--puck-space-1);
  cursor: pointer;
}
._Layer-name_onfgu_85 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
._Layer-icon_onfgu_91 {
  color: var(--puck-outline-color-icon, var(--puck-color-text-subtle));
  margin-top: var(--puck-space-1);
}
._Layer-icon_onfgu_91 svg {
  height: var(--_puck-outline-icon-size);
  width: var(--_puck-outline-icon-size);
}
._Layer-zones_onfgu_101 {
  display: none;
  margin-inline-start: var(--puck-outline-space-indent, var(--puck-space-4));
}
._Layer--isExpanded_onfgu_106 > ._Layer-zones_onfgu_101 {
  display: block;
}
._Layer--isExpanded_onfgu_106 > ._Layer-inner_onfgu_8 > ._Layer-caret_onfgu_57 svg {
  transform: rotate(90deg);
}
@media (hover: hover) and (pointer: fine) {
  ._Layer_onfgu_1:not(._Layer--isSelected_onfgu_115) > ._Layer-inner_onfgu_8:hover {
    --_puck-outline-actions-color-bg: var(--_puck-outline-color-bg-hover);
    border-color: var(--_puck-outline-color-border-hover);
    background: var(--_puck-outline-color-bg-hover);
    transition: none;
  }
}
._Layer--isSelected_onfgu_115 > ._Layer-inner_onfgu_8 {
  border-color: var( --puck-outline-color-border-selected, var(--puck-color-selection-border) );
}
._Layer--isSelected_onfgu_115 > ._Layer-inner_onfgu_8 {
  --_puck-outline-actions-color-bg: var(--_puck-outline-color-bg-selected);
  background: var(--_puck-outline-color-bg-selected);
}
._Layer--isExpandCandidate_onfgu_138 > ._Layer-inner_onfgu_8 {
  border-color: var(--_puck-outline-color-border-hover);
  background: var(--_puck-outline-color-bg-hover);
}
._Layer--isDragSource_onfgu_143 > ._Layer-inner_onfgu_8 {
  color: var(--puck-color-text-muted);
  background: transparent;
}
._Layer--isDragSource_onfgu_143 > ._Layer-zones_onfgu_101 {
  opacity: 0.5;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-actions/styles.module.css/#css-module-data */
._LayerActions_d90t9_2 {
  position: sticky;
  inset-inline-end: calc(var(--puck-space-1) * -1);
  padding-inline: var(--puck-space-1);
  display: flex;
  visibility: hidden;
  flex-shrink: 0;
  color: var(--_puck-outline-color-text);
  background: var(--_puck-outline-actions-color-bg);
  border-top-right-radius: var(--_puck-outline-radius);
  border-bottom-right-radius: var(--_puck-outline-radius);
}
._LayerActions--visible_d90t9_18 {
  visibility: visible;
}
._LayerActions_d90t9_2 svg {
  height: var(--_puck-outline-caret-size);
  width: var(--_puck-outline-caret-size);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-tree-items/styles.module.css/#css-module-data */
._LayerTree_o5tyt_1 {
  color: var(--_puck-outline-color-text);
  font-family: var(--puck-outline-font-family, var(--puck-font-family));
  font-size: var(--puck-outline-font-size, var(--puck-font-size-xxxs));
  margin: 0;
  position: relative;
  list-style: none;
  padding: 0;
}
._LayerTree--nested_o5tyt_12 {
  margin-inline-start: var(--puck-outline-space-indent, var(--puck-space-3));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-tree-zone/styles.module.css/#css-module-data */
._LayerTree-zoneTitle_fvhlh_2 {
  color: var(--_puck-outline-zone-color-text);
  font-size: var( --puck-outline-zone-font-size, calc(var(--puck-font-size-xxxs) * 0.9) );
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  overflow-x: hidden;
  padding-top: var(--puck-space-1);
  padding-bottom: var(--puck-space-1);
  padding-inline-start: var(--_puck-outline-label-indent);
  border: var(--_puck-outline-border-width) solid transparent;
}
._LayerTree-zoneIcon_fvhlh_19 {
  margin-top: var(--puck-space-1);
}
._LayerTree-zoneIcon_fvhlh_19 svg {
  height: var(--_puck-outline-icon-size);
  width: var(--_puck-outline-icon-size);
}
._LayerTree-zoneTitle_fvhlh_2[data-puck-drop-target] {
  color: var(--_puck-outline-color-text-hover);
  position: relative;
  overflow: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/styles.module.css/#css-module-data */
._LayerTreeRoot_1qowl_1 {
  min-width: max-content;
  --_puck-iconbutton-color-bg-hover: transparent;
  --_puck-outline-color-text: var( --puck-outline-color-text, var(--puck-color-text-primary) );
  --_puck-outline-border-width: var( --puck-outline-border-width, var(--puck-border-width-regular) );
  --_puck-outline-radius: var(--puck-outline-radius, var(--puck-radius-m));
  --_puck-outline-caret-size: var( --puck-outline-action-size, var(--puck-icon-size-s) );
  --_puck-outline-icon-size: var( --puck-outline-icon-size, var(--puck-icon-size-xs) );
  --_puck-outline-color-bg-selected: var( --puck-outline-color-bg-selected, var(--puck-color-interactive-subtle) );
  --_puck-outline-color-bg-hover: var( --puck-outline-color-bg-hover, var(--puck-color-interactive-soft) );
  --_puck-outline-color-border-hover: var( --puck-outline-color-border-hover, var(--puck-color-interactive-subtle) );
  --_puck-outline-color-text-hover: var( --puck-outline-color-text-hover, var(--puck-color-interactive) );
  --_puck-outline-color-drop-indicator: var( --puck-outline-color-drop-indicator, var(--puck-color-line-placeholder) );
  --_puck-outline-drop-indicator-size: var(--puck-line-placeholder-width);
  --_puck-outline-zone-color-text: var( --puck-outline-zone-color-text, var(--puck-color-text-muted) );
  --_puck-outline-actions-color-bg: transparent;
  --_puck-outline-caret-slot: calc( var(--_puck-outline-caret-size) + var(--puck-iconbutton-space, var(--puck-space-1)) * 2 );
  --_puck-outline-label-indent: calc( var(--_puck-outline-caret-slot) + var(--puck-space-2) + var(--_puck-outline-border-width) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/components/collapse-all/styles.module.css/#css-module-data */
._CollapseAll_1r4cy_1 {
  visibility: hidden;
}
._CollapseAll-icon_1r4cy_5 {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._CollapseAll--visible_1r4cy_10 {
  visibility: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/components/outline-header/styles.module.css/#css-module-data */
._OutlineHeader_ntv8r_1 {
  display: flex;
  align-items: center;
  width: 100%;
  gap: var(--puck-space-2);
  padding-block: var(--puck-space-3);
  padding-inline: var(--puck-space-4);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/styles.module.css/#css-module-data */
._OutlineWrapper_b9ln0_1 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
  min-width: 0;
}
._OutlineWrapper-collapseAll_b9ln0_9 {
  display: flex;
  align-items: center;
  margin-inline-start: auto;
}
._OutlineWrapper-layers_b9ln0_15 {
  flex-grow: 1;
  min-height: 0;
  overflow: auto;
  padding: var(--puck-space-1);
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Layout/styles.module.css/#css-module-data */
._Puck_tzaxg_19 {
  font-family: var(--puck-font-family);
  overflow-x: hidden;
  visibility: visible !important;
}
@media (min-width: 766px) {
  ._Puck_tzaxg_19 {
    overflow-x: auto;
  }
}
._Puck-portal_tzaxg_31 {
  position: relative;
  z-index: 2;
}
._PuckLayout_tzaxg_36 {
  height: 100dvh;
}
._PuckLayout-inner_tzaxg_40 {
  --puck-frame-width: auto;
  --puck-pluginbar-width: min-content;
  --puck-sidebar-width: 0px;
  --puck-sidebar-left-width: var( --puck-user-sidebar-left-width, var(--puck-sidebar-width) );
  --puck-sidebar-right-width: var( --puck-user-sidebar-right-width, var(--puck-sidebar-width) );
  background-color: var(--puck-color-surface-subtle);
  display: grid;
  grid-template-areas: "header" "editor" "left" "right" "sidenav";
  grid-template-columns: var(--puck-frame-width);
  grid-template-rows: min-content auto 0 0 var(--puck-pluginbar-width);
  height: 100%;
  position: relative;
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-exit);
  z-index: 0;
  overflow: hidden;
}
@media (min-width: 638px) {
  ._PuckLayout-inner_tzaxg_40 {
    --puck-pluginbar-width: 68px;
    grid-template-areas: "header header header header" "sidenav left editor right";
    grid-template-columns: var(--puck-pluginbar-width) 0 var(--puck-frame-width) 0;
    grid-template-rows: min-content auto;
  }
  ._Puck--hidePlugins_tzaxg_73 ._PuckLayout-inner_tzaxg_40 {
    --puck-pluginbar-width: 0;
  }
}
._PuckLayout--mounted_tzaxg_78 ._PuckLayout-inner_tzaxg_40 {
  --puck-sidebar-width: 186px;
}
._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto 30% 0 var(--puck-pluginbar-width);
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-entrance);
}
._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto 55% 0 var(--puck-pluginbar-width);
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-entrance);
}
@media (min-width: 638px) {
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) 0;
    grid-template-rows: min-content auto;
  }
}
._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto min-content 0 var(--puck-pluginbar-width);
}
@media (min-width: 638px) {
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) 0;
    grid-template-rows: min-content auto;
  }
}
@media (min-width: 638px) {
  ._PuckLayout--rightSideBarVisible_tzaxg_137 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) 0 var(--puck-frame-width) var(--puck-sidebar-right-width);
  }
}
@media (min-width: 638px) {
  ._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--rightSideBarVisible_tzaxg_137 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) var(--puck-sidebar-right-width);
  }
}
@media (min-width: 458px) {
  ._PuckLayout-mounted_tzaxg_156 ._PuckLayout-inner_tzaxg_40 {
    --puck-frame-width: minmax(266px, auto);
  }
}
@media (min-width: 638px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: minmax(186px, 250px);
  }
}
@media (min-width: 766px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-frame-width: auto;
  }
}
@media (min-width: 990px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 256px;
  }
}
@media (min-width: 1198px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 274px;
  }
}
@media (min-width: 1398px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 290px;
  }
}
@media (min-width: 1598px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 320px;
  }
}
._PuckLayout-nav_tzaxg_197 {
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  background-color: var( --puck-pluginbar-color-bg, var(--puck-color-surface-subtle) );
  grid-area: sidenav;
  overflow: hidden;
  width: 100%;
}
@media (min-width: 638px) {
  ._PuckLayout-nav_tzaxg_197 {
    border-top: 0;
    border-right: var(--puck-border-width-regular) solid var(--puck-color-border);
    box-sizing: border-box;
  }
}
._PuckLayout-header_tzaxg_217 {
  grid-area: header;
}
._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-header_tzaxg_217 {
  overflow: hidden;
}
@media (min-width: 638px) {
  ._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-header_tzaxg_217 {
    overflow: auto;
  }
}
._PuckPluginTab_tzaxg_231 {
  display: none;
  flex-grow: 1;
  max-height: 100%;
}
._PuckPluginTab--visible_tzaxg_237 {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
._PuckPluginTab-body_tzaxg_243 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  max-height: 100%;
  min-height: 0;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/MenuBar/styles.module.css/#css-module-data */
._MenuBar_1hxnj_1 {
  background-color: var(--_puck-menu-bar-color-bg, var(--puck-color-surface));
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: none;
  left: 0;
  margin-top: 1px;
  padding: var(--puck-space-2) var(--puck-space-4);
  position: absolute;
  right: 0;
  top: 100%;
  z-index: 2;
}
._MenuBar--menuOpen_1hxnj_14 {
  display: block;
}
@media (min-width: 638px) {
  ._MenuBar_1hxnj_1 {
    border: none;
    display: block;
    margin-top: 0;
    overflow-y: visible;
    padding: 0;
    position: static;
  }
}
._MenuBar-inner_1hxnj_29 {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-2) var(--puck-space-4);
  justify-content: flex-end;
}
@media (min-width: 638px) {
  ._MenuBar-inner_1hxnj_29 {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
  }
}
._MenuBar-history_1hxnj_45 {
  display: flex;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Header/styles.module.css/#css-module-data */
._PuckHeader_c2nei_1 {
  --_puck-menu-bar-color-bg: var( --puck-header-color-bg, var(--puck-color-surface) );
  background: var(--puck-header-color-bg, var(--puck-color-surface));
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-header-color-text, var(--puck-color-text));
  --_puck-heading-color: var(--puck-header-color-text, var(--puck-color-text));
  grid-area: header;
  position: relative;
  max-width: 100vw;
}
@media (min-width: 638px) {
  ._PuckHeader_c2nei_1 {
    padding-left: 67px;
  }
  ._PuckHeader--hidePlugins_c2nei_21 {
    padding-left: 0;
  }
}
._PuckHeader-inner_c2nei_26 {
  align-items: end;
  display: grid;
  gap: var(--puck-space-chrome-gutter);
  grid-template-areas: "left middle right";
  grid-template-columns: 1fr auto 1fr;
  grid-template-rows: auto;
  padding: var(--puck-space-chrome-gutter);
}
@media (min-width: 638px) {
  ._PuckHeader-inner_c2nei_26 {
    border-left: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
  ._PuckHeader--hidePlugins_c2nei_21 ._PuckHeader-inner_c2nei_26 {
    border-left: none;
  }
}
._PuckHeader-toggle_c2nei_46 {
  display: flex;
  margin-inline-start: calc(var(--puck-space-1) * -1);
  padding-top: 2px;
}
._PuckHeader-rightSideBarToggle_c2nei_52,
._PuckHeader-leftSideBarToggle_c2nei_53 {
  display: none;
}
@media (min-width: 638px) {
  ._PuckHeader-rightSideBarToggle_c2nei_52,
  ._PuckHeader-leftSideBarToggle_c2nei_53 {
    display: block;
  }
}
._PuckHeader-title_c2nei_64 {
  align-self: center;
}
._PuckHeader-path_c2nei_68 {
  font-family: var(--puck-font-family-monospaced);
  font-size: var(--puck-font-size-xxs);
  font-weight: normal;
  word-break: break-all;
}
._PuckHeader-tools_c2nei_75 {
  display: flex;
  gap: var(--puck-space-4);
  justify-content: flex-end;
}
._PuckHeader-menuButton_c2nei_81 {
  color: var(--puck-color-text-muted);
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._PuckHeader--menuOpen_c2nei_86 ._PuckHeader-menuButton_c2nei_81 {
  color: var(--puck-color-text);
}
@media (min-width: 638px) {
  ._PuckHeader-menuButton_c2nei_81 {
    display: none;
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/SidebarSection/styles.module.css/#css-module-data */
._SidebarSection_1fbnz_1 {
  display: flex;
  position: relative;
  flex-direction: column;
  color: var(--puck-color-text);
}
._SidebarSection_1fbnz_1:last-of-type {
  flex-grow: 1;
}
._SidebarSection-title_1fbnz_12 {
  background: var(--_puck-sidebar-section-color-bg, var(--puck-color-surface));
  padding: var(--puck-space-4);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  overflow-x: auto;
}
._SidebarSection-title_1fbnz_12:has(+ * [data-puck-tablist]) {
  border-bottom: none;
  padding-bottom: var(--puck-space-2);
}
._SidebarSection--noBorderTop_1fbnz_25 > ._SidebarSection-title_1fbnz_12 {
  border-top: 0px;
}
._SidebarSection-content_1fbnz_29:last-child {
  padding-bottom: var(--puck-space-1);
}
._SidebarSection_1fbnz_1:last-of-type ._SidebarSection-content_1fbnz_29 {
  border-bottom: none;
  flex-grow: 1;
}
._SidebarSection-breadcrumbLabel_1fbnz_38 {
  background: none;
  border: 0;
  border-radius: var(--puck-radius-xs);
  color: var(--puck-color-interactive);
  cursor: pointer;
  font: inherit;
  flex-shrink: 0;
  padding: 0;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._SidebarSection-breadcrumbLabel_1fbnz_38:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._SidebarSection-breadcrumbLabel_1fbnz_38:hover {
    color: var(--puck-color-interactive-hover);
    transition: none;
  }
}
._SidebarSection-breadcrumbLabel_1fbnz_38:active {
  color: var(--puck-color-interactive-active);
  transition: none;
}
._SidebarSection-breadcrumbs_1fbnz_67 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._SidebarSection-breadcrumb_1fbnz_38 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._SidebarSection-heading_1fbnz_79 {
  padding-inline-end: var(--puck-space-4);
}
._SidebarSection-loadingOverlay_1fbnz_83 {
  background: var(--puck-color-surface);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Breadcrumbs/styles.module.css/#css-module-data */
._Breadcrumbs_8c6w5_1 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7 {
  background: none;
  border: 0;
  border-radius: var(--puck-radius-xs);
  color: var(--puck-color-interactive);
  cursor: pointer;
  font: inherit;
  flex-shrink: 0;
  padding: 0;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Breadcrumbs-breadcrumbLabel_8c6w5_7:hover {
    color: var(--puck-color-interactive-hover);
    transition: none;
  }
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7:active {
  color: var(--puck-color-interactive-active);
  transition: none;
}
._Breadcrumbs-breadcrumb_8c6w5_7 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ViewportControls/styles.module.css/#css-module-data */
._ViewportControls_v26yb_1 {
  position: relative;
}
._ViewportControls--fullScreen_v26yb_5 {
  border-radius: 32px;
  display: flex;
  position: absolute;
  bottom: var(--puck-space-3);
  right: var(--puck-space-3);
  overflow: hidden;
}
._ViewportControls-toggleButton_v26yb_14 {
  display: none;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-toggleButton_v26yb_14 {
  align-items: center;
  background-color: var(--puck-color-surface-inverse);
  border: var(--puck-border-width-regular) solid var(--puck-color-border-inverse);
  border-radius: var(--puck-radius-pill);
  cursor: pointer;
  color: var(--puck-color-text-inverse);
  display: flex;
  justify-content: center;
  width: 42px;
  height: 42px;
  z-index: 1;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-toggleButton_v26yb_14:hover {
  color: var(--puck-color-interactive-inverse-hover);
  border: var(--puck-border-width-regular) solid var(--puck-color-interactive-inverse-hover);
}
._ViewportControls-actions_v26yb_39 {
  display: flex;
}
._ViewportControls-actionsInner_v26yb_43 {
  display: flex;
  box-sizing: border-box;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  z-index: 0;
  overflow: hidden;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-actionsInner_v26yb_43 {
  background: var(--puck-color-surface-muted);
  border: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-radius: var(--puck-radius-pill);
  margin-left: none;
  margin-right: none;
  padding-right: 42px;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-actionsInner_v26yb_43 {
  transform: translateX(100%);
  transition: transform var(--puck-duration-medium) var(--puck-ease-emphasized);
}
._ViewportControls--fullScreen_v26yb_5._ViewportControls--isExpanded_v26yb_67 ._ViewportControls-actionsInner_v26yb_43 {
  transform: translateX(42px);
}
._ViewportControls-divider_v26yb_72 {
  border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  margin-bottom: var(--puck-space-2);
  margin-top: var(--puck-space-2);
}
._ViewportControls-zoomSelect_v26yb_79 {
  appearance: none;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23c3c3c3'><polygon points='0,0 100,0 50,50'/></svg>") no-repeat;
  background-size: 10px;
  color: currentColor;
  background-position: calc(100% - 12px) calc(50% + 3px);
  background-repeat: no-repeat;
  border: 0;
  font-size: var(--puck-font-size-xxxs);
  padding: 0;
  padding-left: var(--puck-space-2);
  width: 96px;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-zoom_v26yb_79 {
  display: none;
}
@media (min-width: 638px) {
  ._ViewportControls-zoom_v26yb_79,
  ._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-zoom_v26yb_79 {
    display: flex;
    justify-content: center;
  }
}
._ViewportControls-zoomSelect_v26yb_79:dir(rtl) {
  background-position: 12px calc(50% + 3px);
}
._ViewportButton-inner_v26yb_110 {
  align-items: center;
  display: flex;
  justify-content: center;
  height: 32px;
  width: 32px;
}
._ViewportButton--isActive_v26yb_118 ._ViewportButton-inner_v26yb_110 {
  color: var(--puck-color-interactive);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Canvas/styles.module.css/#css-module-data */
._PuckCanvas_zw9iy_1 {
  color: var(--puck-canvas-color-text, var(--puck-color-text));
  background: var(--puck-canvas-color-bg, var(--puck-color-surface-muted));
  display: flex;
  grid-area: editor;
  flex-direction: column;
  padding: var(--puck-space-chrome-gutter);
  position: relative;
  overflow: auto;
}
@media (min-width: 1198px) {
  ._PuckCanvas_zw9iy_1 {
    padding: calc(var(--puck-space-chrome-gutter) * 1.5);
    padding-top: calc(var(--puck-space-chrome-gutter) * 0.5);
  }
  ._PuckCanvas_zw9iy_1:not(._PuckCanvas_zw9iy_1:has(._PuckCanvas-controls_zw9iy_18)) {
    padding-top: calc(var(--puck-space-chrome-gutter) * 1.5);
  }
}
._PuckCanvas--fullScreen_zw9iy_23 {
  padding: 0;
  overflow: hidden;
}
@media (min-width: 1198px) {
  ._PuckCanvas--fullScreen_zw9iy_23 {
    padding: 0;
  }
}
._PuckCanvas-inner_zw9iy_34 {
  display: flex;
  height: 100%;
  justify-content: center;
  min-width: 288px;
  position: relative;
  width: 100%;
}
._PuckCanvas-root_zw9iy_43 {
  background: var(--puck-canvas-preview-color-bg, var(--puck-color-surface));
  outline: var(--puck-border-width-regular) solid var(--puck-color-border);
  box-sizing: content-box;
  min-width: 321px;
  position: absolute;
  pointer-events: none;
  transform-origin: top;
  top: 0;
  bottom: 0;
  opacity: 0;
}
@media (min-width: 1198px) {
  ._PuckCanvas-root_zw9iy_43 {
    min-width: unset;
  }
}
@media (prefers-reduced-motion: reduce) {
  ._PuckCanvas-root_zw9iy_43 {
    transition: none !important;
  }
}
._PuckCanvas--ready_zw9iy_68 ._PuckCanvas-root_zw9iy_43 {
  pointer-events: unset;
  opacity: 1;
}
._PuckCanvas-loader_zw9iy_73 {
  align-items: center;
  color: var(--puck-color-text-subtle);
  display: flex;
  height: 100%;
  justify-content: center;
  transition: opacity var(--puck-duration-slow) var(--puck-ease-entrance);
  opacity: 0;
  pointer-events: none;
}
._PuckCanvas--showLoader_zw9iy_84 ._PuckCanvas-loader_zw9iy_73 {
  opacity: 1;
}
._PuckCanvas--showLoader_zw9iy_84._PuckCanvas--ready_zw9iy_68 ._PuckCanvas-loader_zw9iy_73 {
  opacity: 0;
  height: 0;
  transition: none;
}
._PuckCanvas-controls_zw9iy_18 {
  padding-bottom: calc(var(--puck-space-chrome-gutter) * 0.5);
}
._PuckCanvas--fullScreen_zw9iy_23 ._PuckCanvas-controls_zw9iy_18 {
  padding-bottom: 0;
  z-index: 1;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/ResizeHandle/styles.module.css/#css-module-data */
@media (min-width: 766px) {
  ._ResizeHandle_144bf_2 {
    position: absolute;
    width: 5px;
    height: 100%;
    cursor: col-resize;
    z-index: 10;
    background: transparent;
    top: 0;
  }
  ._ResizeHandle_144bf_2:hover {
    background: rgba(0, 0, 0, 0.1);
  }
  ._ResizeHandle--left_144bf_16 {
    right: -3px;
  }
  ._ResizeHandle--right_144bf_20 {
    left: -3px;
  }
}

/* components/Puck/components/ResizeHandle/styles.css */
[data-resize-overlay] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  cursor: col-resize;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Sidebar/styles.module.css/#css-module-data */
._Sidebar_16oed_1 {
  border-block-start: var(--puck-border-width-regular) solid var(--puck-color-border);
  position: relative;
  display: none;
  flex-direction: column;
  overflow-y: auto;
}
._Sidebar--isVisible_16oed_10 {
  display: flex;
}
._Sidebar--left_16oed_14 {
  --_puck-sidebar-section-color-bg: var( --puck-sidebar-left-color-bg, var(--puck-color-surface) );
  background: var( --puck-sidebar-left-color-bg, var(--puck-color-surface-subtle) );
  grid-area: left;
}
@media (min-width: 766px) {
  ._Sidebar--left_16oed_14 {
    border-block-start: 0;
    border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
}
._Sidebar--right_16oed_34 {
  --_puck-sidebar-section-color-bg: var( --puck-sidebar-right-color-bg, var(--puck-color-surface) );
  background: var(--puck-sidebar-right-color-bg, var(--puck-color-surface));
  grid-area: right;
}
@media (min-width: 766px) {
  ._Sidebar--right_16oed_34 {
    border-block-start: 0;
    border-inline-start: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
}
._Sidebar-resizeHandle_16oed_51 {
  position: absolute;
  height: 100%;
}
._Sidebar--left_16oed_14 + ._Sidebar-resizeHandle_16oed_51 {
  grid-area: left;
  justify-self: end;
}
._Sidebar--right_16oed_34 + ._Sidebar-resizeHandle_16oed_51 {
  grid-area: right;
  justify-self: start;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Nav/styles.module.css/#css-module-data */
._Nav_vll2r_1 {
  display: flex;
}
._Nav-list_vll2r_5 {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-x: auto;
  gap: var(--puck-space-2);
}
@media (min-width: 638px) {
  ._Nav-list_vll2r_5 {
    padding-top: 32px;
    flex-direction: column;
    gap: var(--puck-space-4);
    width: 100%;
  }
}
._Nav-mobileActions_vll2r_23 {
  align-items: center;
  display: flex;
  justify-content: center;
  margin-inline-start: auto;
  padding: var(--puck-space-1) var(--puck-space-4);
  border-inline-start: var(--puck-border-width-regular) solid var(--puck-color-border);
}
@media (min-width: 638px) {
  ._Nav-mobileActions_vll2r_23 {
    display: none;
  }
}
._NavItem-link_vll2r_39 {
  text-align: center;
  align-items: center;
  color: var(--puck-pluginbar-color-text, var(--puck-color-text-secondary));
  display: flex;
  gap: var(--puck-space-2);
  text-decoration: none;
  cursor: pointer;
  border-radius: var(--puck-radius-m);
  padding: var(--puck-space-2) var(--puck-space-1);
  width: 64px;
  box-sizing: border-box;
}
@media (min-width: 638px) {
  ._NavItem-link_vll2r_39 {
    width: auto;
  }
}
._NavItem_vll2r_39:first-of-type {
  padding-left: var(--puck-space-4);
}
._NavItem_vll2r_39:last-of-type {
  padding-right: var(--puck-space-4);
}
@media (min-width: 638px) {
  ._NavItem_vll2r_39:first-of-type,
  ._NavItem_vll2r_39:last-of-type {
    padding: 0;
  }
}
._NavItem-link_vll2r_39 {
  border-top: var(--puck-border-width-strong) solid transparent;
  border-bottom: var(--puck-border-width-strong) solid transparent;
  border-radius: var(--puck-radius-none);
  flex-direction: column;
  font-size: var(--puck-pluginbar-font-size, var(--puck-font-size-xxxs));
}
@media (min-width: 638px) {
  ._NavItem-link_vll2r_39 {
    border: 0;
    border-left: var(--puck-border-width-strong) solid transparent;
    border-right: var(--puck-border-width-strong) solid transparent;
  }
}
._NavItem-linkIcon_vll2r_90 {
  height: 2em;
  width: 2em;
}
._NavItem-linkIcon_vll2r_90 svg {
  height: 100%;
  width: 100%;
}
._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
  background-color: var(--puck-color-interactive-subtle);
  color: var( --puck-pluginbar-color-text-selected, var(--puck-color-interactive) );
  font-weight: var(--puck-font-weight-semibold);
}
._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
  background-color: transparent;
  border-top-color: var(--puck-color-interactive);
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  font-weight: var(--puck-font-weight-semibold);
}
@media (min-width: 638px) {
  ._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
    border-top-color: transparent;
    border-right-color: var( --puck-pluginbar-color-text-selected, var(--puck-color-interactive) );
  }
}
._NavItem_vll2r_39:not(._NavItem--active_vll2r_100) > ._NavItem-link_vll2r_39:hover {
  background-color: var( --puck-pluginbar-color-bg-hover, var(--puck-color-interactive-soft) );
  color: var(--puck-pluginbar-color-text-hover, var(--puck-color-interactive));
}
@media (min-width: 638px) {
  ._NavItem--mobileOnly_vll2r_136 {
    display: none;
  }
}
._NavItem--desktopOnly_vll2r_141 {
  display: none;
}
@media (min-width: 638px) {
  ._NavItem--desktopOnly_vll2r_141 {
    display: block;
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/blocks/styles.module.css/#css-module-data */
._BlocksPlugin_9af19_1 {
  padding: var(--puck-drawer-space, var(--puck-space-4));
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/outline/styles.module.css/#css-module-data */
._OutlinePlugin_1ylsc_1 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
  min-width: 0;
  position: relative;
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/fields/styles.module.css/#css-module-data */
._FieldsPlugin_1q574_1 {
  background: var(--puck-color-surface);
  height: 100%;
  overflow-y: auto;
}
._FieldsPlugin-header_1q574_7 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  font-weight: var(--puck-font-weight-semibold);
  padding-bottom: var(--puck-space-2);
  padding-left: var(--puck-space-4);
  padding-right: var(--puck-space-4);
  padding-top: var(--puck-space-2);
}
._FieldsPlugin-header_1q574_7:has(+ * [data-puck-tablist]) {
  border-bottom: none;
}
@media (min-width: 638px) {
  ._FieldsPlugin-header_1q574_7 {
    padding: var(--puck-space-4);
  }
}`,pQ="data-puck-style-source",p0="puck",p1=new WeakMap,p2=(e,t,r=!1)=>{let n=e.head;if(n){if(t.parentElement!==n)return void(r?n.prepend(t):n.append(t));r&&n.firstChild!==t&&n.prepend(t),r||n.lastChild===t||n.append(t)}},p4=e=>(null==e?void 0:e.getAttribute(pQ))===p0,p3=e=>{var t;let r=(t=null==e?void 0:e.document)?t:"u">typeof document?document:void 0;(0,rb.useInsertionEffect)(()=>{if(!e||!r)return;let t=(e=>{let t=p1.get(e);if(t)return t;let r=new Map;return p1.set(e,r),r})(r),n=t.get(e.id);if(n)n.count=n.count+1,n.el.textContent!==e.cssText&&(n.el.textContent=e.cssText),p2(r,n.el,e.prepend);else{let n=((e,t,r,n=!1)=>{let o=e.createElement("style");return o.setAttribute(pQ,p0),o.setAttribute("data-puck-style-id",t),o.textContent=r,p2(e,o,n),o})(r,e.id,e.cssText,e.prepend);t.set(e.id,{count:1,el:n})}return()=>{let r=t.get(e.id);r&&(r.count=r.count-1,r.count<=0&&(r.el.remove(),t.delete(e.id)))}},[null==e?void 0:e.cssText,null==e?void 0:e.id,null==e?void 0:e.prepend,null==e?void 0:e.document,r])},p5=null,p6='style, link[rel="stylesheet"]',p8="data-puck-style-mirror",p9=e=>!(!e.matches(p6)||p4(e))&&("STYLE"!==e.tagName||!!e.innerHTML.trim()),p7=e=>Array.from(document.styleSheets).find(t=>t.ownerNode.href===e.href),he=(e,t)=>{let r=e.attributes;(null==r?void 0:r.length)>0&&Array.from(r).forEach(e=>{t.setAttribute(e.name,e.value)})},ht=({children:e,debug:t=!1,onStylesLoaded:r=()=>null,syncHostStyles:n=!0})=>{let{document:o,window:i}=hn();return p3(o?{cssText:'/* styles/color.css */\n@layer puck-tokens {\n  :root {\n    --puck-color-rose-01: #4a001c;\n    --puck-color-rose-02: #670833;\n    --puck-color-rose-03: #87114c;\n    --puck-color-rose-04: #a81a66;\n    --puck-color-rose-05: #bc5089;\n    --puck-color-rose-06: #cc7ca5;\n    --puck-color-rose-07: #d89aba;\n    --puck-color-rose-08: #e3b8cf;\n    --puck-color-rose-09: #efd6e3;\n    --puck-color-rose-10: #f6eaf1;\n    --puck-color-rose-11: #faf4f8;\n    --puck-color-rose-12: #fef8fc;\n    --puck-color-azure-01: #00175d;\n    --puck-color-azure-02: #002c77;\n    --puck-color-azure-03: #014292;\n    --puck-color-azure-04: #0158ad;\n    --puck-color-azure-05: #3479be;\n    --puck-color-azure-06: #6499cf;\n    --puck-color-azure-07: #88b0da;\n    --puck-color-azure-08: #abc7e5;\n    --puck-color-azure-09: #cfdff0;\n    --puck-color-azure-10: #e7eef7;\n    --puck-color-azure-11: #f3f6fb;\n    --puck-color-azure-12: #f7faff;\n    --puck-color-green-01: #002000;\n    --puck-color-green-02: #043604;\n    --puck-color-green-03: #084e08;\n    --puck-color-green-04: #0c680c;\n    --puck-color-green-05: #1d882f;\n    --puck-color-green-06: #2faa53;\n    --puck-color-green-07: #56c16f;\n    --puck-color-green-08: #7dd78b;\n    --puck-color-green-09: #b8e8bf;\n    --puck-color-green-10: #ddf3e0;\n    --puck-color-green-11: #eff8f0;\n    --puck-color-green-12: #f3fcf4;\n    --puck-color-yellow-01: #211000;\n    --puck-color-yellow-02: #362700;\n    --puck-color-yellow-03: #4c4000;\n    --puck-color-yellow-04: #645a00;\n    --puck-color-yellow-05: #877614;\n    --puck-color-yellow-06: #ab9429;\n    --puck-color-yellow-07: #bfac4e;\n    --puck-color-yellow-08: #d4c474;\n    --puck-color-yellow-09: #e6deb1;\n    --puck-color-yellow-10: #f3efd9;\n    --puck-color-yellow-11: #f9f7ed;\n    --puck-color-yellow-12: #fcfaf0;\n    --puck-color-red-01: #4c0000;\n    --puck-color-red-02: #6a0a10;\n    --puck-color-red-03: #8a1422;\n    --puck-color-red-04: #ac1f35;\n    --puck-color-red-05: #bf5366;\n    --puck-color-red-06: #ce7e8e;\n    --puck-color-red-07: #d99ca8;\n    --puck-color-red-08: #e4b9c2;\n    --puck-color-red-09: #efd7db;\n    --puck-color-red-10: #f6eaec;\n    --puck-color-red-11: #faf4f5;\n    --puck-color-red-12: #fff9fa;\n    --puck-color-grey-01: #181818;\n    --puck-color-grey-02: #292929;\n    --puck-color-grey-03: #404040;\n    --puck-color-grey-04: #5a5a5a;\n    --puck-color-grey-05: #767676;\n    --puck-color-grey-06: #949494;\n    --puck-color-grey-07: #ababab;\n    --puck-color-grey-08: #c3c3c3;\n    --puck-color-grey-09: #dcdcdc;\n    --puck-color-grey-10: #efefef;\n    --puck-color-grey-11: #f5f5f5;\n    --puck-color-grey-12: #fafafa;\n    --puck-color-black: #000000;\n    --puck-color-white: #ffffff;\n  }\n}\n\n/* styles/tokens.css */\n@layer puck-tokens {\n  :root {\n    --puck-color-surface: var(--puck-color-white);\n    --puck-color-surface-muted: var(--puck-color-grey-11);\n    --puck-color-surface-subtle: var(--puck-color-grey-12);\n    --puck-color-surface-inverse: var(--puck-color-grey-01);\n    --puck-color-border: var(--puck-color-grey-09);\n    --puck-color-border-hover: var(--puck-color-grey-05);\n    --puck-color-border-muted: var(--puck-color-grey-10);\n    --puck-color-border-inverse: var(--puck-color-grey-05);\n    --puck-color-text: var(--puck-color-black);\n    --puck-color-text-secondary: var(--puck-color-grey-04);\n    --puck-color-text-muted: var(--puck-color-grey-05);\n    --puck-color-text-subtle: var(--puck-color-grey-07);\n    --puck-color-text-inverse: var(--puck-color-white);\n    --puck-opacity-text-inverse: 0.75;\n    --puck-color-interactive: var(--puck-color-azure-04);\n    --puck-color-interactive-hover: var(--puck-color-azure-03);\n    --puck-color-interactive-active: var(--puck-color-azure-02);\n    --puck-color-interactive-subtle: var(--puck-color-azure-10);\n    --puck-color-interactive-soft: var(--puck-color-azure-11);\n    --puck-color-interactive-soft-hover: var(--puck-color-azure-12);\n    --puck-color-interactive-neutral-hover: var(--puck-color-grey-10);\n    --puck-color-interactive-inverse-hover: var(--puck-color-azure-06);\n    --puck-color-interactive-inverse-active: var(--puck-color-azure-07);\n    --puck-color-focus-ring: var(--puck-color-azure-05);\n    --puck-color-selection-bg: color-mix( in srgb, var(--puck-color-azure-09) 30%, transparent );\n    --puck-color-selection-border: var(--puck-color-azure-08);\n    --puck-color-line-placeholder: var(--puck-color-azure-06);\n    --puck-color-highlight: var(--puck-color-rose-07);\n    --puck-color-bg-disabled: var(--puck-color-grey-07);\n    --puck-color-text-disabled: var(--puck-color-grey-03);\n    --puck-color-overlay-backdrop: color-mix( in srgb, var(--puck-color-black) 75%, transparent );\n    --puck-space-1: 4px;\n    --puck-space-2: 8px;\n    --puck-space-3: 12px;\n    --puck-space-4: 16px;\n    --puck-space-5: 24px;\n    --puck-space-chrome-gutter: var(--puck-space-4);\n    --puck-radius-none: 0;\n    --puck-radius-xs: 2px;\n    --puck-radius-s: 3px;\n    --puck-radius-m: 4px;\n    --puck-radius-l: 8px;\n    --puck-radius-pill: 30px;\n    --puck-radius-round: 100%;\n    --puck-border-width-hairline: 0.5px;\n    --puck-border-width-regular: 1px;\n    --puck-border-width-focus: 2px;\n    --puck-border-width-strong: 4px;\n    --puck-duration-fast: 50ms;\n    --puck-duration-medium: 150ms;\n    --puck-duration-slow: 250ms;\n    --puck-ease-exit: ease-in;\n    --puck-ease-emphasized: ease-in-out;\n    --puck-ease-entrance: ease-out;\n    --puck-font-weight-regular: 400;\n    --puck-font-weight-medium: 500;\n    --puck-font-weight-semibold: 600;\n    --puck-font-weight-bold: 700;\n    --puck-font-weight-heavy: 800;\n    --puck-letter-spacing-ui: 0.05ch;\n    --puck-letter-spacing-heading: 0.08ch;\n    --puck-icon-size-xs: 14px;\n    --puck-icon-size-s: 16px;\n    --puck-icon-size-m: 18px;\n    --puck-icon-size-l: 24px;\n    --puck-space-m-unitless: 24;\n    --puck-user-sidebar-left-width: var(--puck-sidebar-width);\n    --puck-user-sidebar-right-width: var(--puck-sidebar-width);\n    --puck-slot-min-empty-height: 128px;\n    --puck-line-placeholder-width: 2px;\n  }\n}\n\n/* styles/typography.css */\n@layer puck-tokens {\n  :root {\n    --puck-font-size-scale-base-unitless: 12;\n    --puck-font-size-xxxs-unitless: 12;\n    --puck-font-size-xxs-unitless: 14;\n    --puck-font-size-xs-unitless: 16;\n    --puck-font-size-s-unitless: 18;\n    --puck-font-size-m-unitless: 21;\n    --puck-font-size-l-unitless: 24;\n    --puck-font-size-xl-unitless: 28;\n    --puck-font-size-xxl-unitless: 36;\n    --puck-font-size-xxxl-unitless: 48;\n    --puck-font-size-xxxxl-unitless: 56;\n    --puck-font-size-xxxs: calc( 1rem * var(--puck-font-size-xxxs-unitless) / 16 );\n    --puck-font-size-xxs: calc(1rem * var(--puck-font-size-xxs-unitless) / 16);\n    --puck-font-size-xs: calc(1rem * var(--puck-font-size-xs-unitless) / 16);\n    --puck-font-size-s: calc(1rem * var(--puck-font-size-s-unitless) / 16);\n    --puck-font-size-m: calc(1rem * var(--puck-font-size-m-unitless) / 16);\n    --puck-font-size-l: calc(1rem * var(--puck-font-size-l-unitless) / 16);\n    --puck-font-size-xl: calc(1rem * var(--puck-font-size-xl-unitless) / 16);\n    --puck-font-size-xxl: calc(1rem * var(--puck-font-size-xxl-unitless) / 16);\n    --puck-font-size-xxxl: calc( 1rem * var(--puck-font-size-xxxl-unitless) / 16 );\n    --puck-font-size-xxxxl: calc( 1rem * var(--puck-font-size-xxxxl-unitless) / 16 );\n    --puck-font-size-base: var(--puck-font-size-xs);\n    --puck-line-height-reset: 1;\n    --puck-line-height-xs: calc( var(--puck-space-m-unitless) / var(--puck-font-size-m-unitless) );\n    --puck-line-height-s: calc( var(--puck-space-m-unitless) / var(--puck-font-size-s-unitless) );\n    --puck-line-height-m: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xs-unitless) );\n    --puck-line-height-l: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xxs-unitless) );\n    --puck-line-height-xl: calc( var(--puck-space-m-unitless) / var(--puck-font-size-scale-base-unitless) );\n    --puck-line-height-base: var(--puck-line-height-m);\n    --puck-fallback-font-stack:\n      -apple-system,\n      BlinkMacSystemFont,\n      Segoe UI,\n      Helvetica Neue,\n      sans-serif,\n      Apple Color Emoji,\n      Segoe UI Emoji,\n      Segoe UI Symbol;\n    --puck-font-family: Inter, var(--puck-fallback-font-stack);\n    --puck-font-family-monospaced:\n      ui-monospace,\n      "Cascadia Code",\n      "Source Code Pro",\n      Menlo,\n      Consolas,\n      "DejaVu Sans Mono",\n      monospace;\n  }\n  @supports (font-variation-settings: normal) {\n    :root {\n      --puck-font-family: InterVariable, var(--puck-fallback-font-stack);\n    }\n  }\n}\n\n/* bundle/core.css */\n:root {\n  --_puck-styles-loaded: "true";\n}\n#frame-root {\n  height: 1px;\n  min-height: 100vh;\n}\n[data-puck-entry] {\n  position: relative;\n  z-index: 0;\n}\n\n/* css-module:/home/runner/work/puck/puck/packages/core/components/ActionBar/styles.module.css/#css-module-data */\n._ActionBar_gr1cb_1 {\n  align-items: center;\n  cursor: default;\n  display: flex;\n  width: auto;\n  padding-top: var(--puck-actionbar-space-y, var(--puck-space-1));\n  padding-bottom: var(--puck-actionbar-space-y, var(--puck-space-1));\n  padding-inline-start: var(--puck-actionbar-space-x, 0);\n  padding-inline-end: var(--puck-actionbar-space-x, 0);\n  border-radius: var(--puck-actionbar-radius, var(--puck-radius-l));\n  background: var(--puck-actionbar-color-bg, var(--puck-color-surface-inverse));\n  color: var(--puck-color-text-inverse);\n  font-family: var(--puck-font-family);\n  min-height: 26px;\n}\n._ActionBar-label_gr1cb_17 {\n  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));\n  font-size: var(--puck-actionbar-font-size, var(--puck-font-size-xxxs));\n  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));\n  font-weight: var(--puck-font-weight-medium);\n  padding-inline-start: var(--puck-space-2);\n  padding-inline-end: var(--puck-space-2);\n  margin-inline-start: var(--puck-space-1);\n  margin-inline-end: var(--puck-space-1);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n._ActionBarAction_gr1cb_30 + ._ActionBar-label_gr1cb_17 {\n  padding-inline-start: 0;\n}\n._ActionBar-label_gr1cb_17 + ._ActionBarAction_gr1cb_30 {\n  margin-inline-start: calc(var(--puck-space-1) * -1);\n}\n._ActionBar-group_gr1cb_38 {\n  align-items: center;\n  border-inline-start: var(--puck-border-width-hairline) solid var(--puck-actionbar-color-separator, var(--puck-color-border-inverse));\n  display: flex;\n  height: 100%;\n  padding-inline-start: var(--puck-space-1);\n  padding-inline-end: var(--puck-space-1);\n}\n._ActionBar-group_gr1cb_38:first-of-type {\n  border-inline-start: 0;\n}\n._ActionBar-group_gr1cb_38:empty {\n  display: none;\n}\n._ActionBarAction_gr1cb_30 {\n  background: transparent;\n  border: none;\n  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));\n  cursor: pointer;\n  padding: var(--puck-actionbar-action-space, 6px);\n  margin-inline-start: var(--puck-space-1);\n  margin-inline-end: var(--puck-space-1);\n  border-radius: var(--puck-radius-m);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));\n  transition: color var(--puck-duration-fast) var(--puck-ease-exit), opacity var(--puck-duration-fast) var(--puck-ease-exit);\n}\n._ActionBarAction--disabled_gr1cb_74 {\n  cursor: auto;\n  color: var( --puck-actionbar-color-action-disabled, var(--puck-color-text-inverse) );\n  opacity: var(--puck-actionbar-opacity-action-disabled, 0.54);\n}\n._ActionBarAction--grab_gr1cb_83 {\n  cursor: grab;\n  touch-action: none;\n}\n._ActionBarAction-icon_gr1cb_88 {\n  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));\n  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));\n}\n._ActionBarAction_gr1cb_30 svg {\n  max-width: none !important;\n}\n._ActionBarAction_gr1cb_30:focus-visible {\n  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);\n  outline-offset: calc(var(--puck-border-width-focus) * -1);\n}\n@media (hover: hover) and (pointer: fine) {\n  ._ActionBarAction_gr1cb_30:hover:not(._ActionBarAction--disabled_gr1cb_74) {\n    color: var( --puck-actionbar-color-action-hover, var(--puck-color-interactive-inverse-hover) );\n    opacity: 1;\n    transition: none;\n  }\n}\n._ActionBarAction_gr1cb_30:active:not(._ActionBarAction--disabled_gr1cb_74),\n._ActionBarAction--active_gr1cb_114 {\n  color: var( --puck-actionbar-color-action-active, var(--puck-color-interactive-inverse-active) );\n  opacity: 1;\n  transition: none;\n}\n._ActionBar-group_gr1cb_38 * {\n  margin: 0;\n}\n._ActionBar-separator_gr1cb_127 {\n  background: var( --puck-actionbar-color-separator, var(--puck-color-border-inverse) );\n  margin-inline: var(--puck-space-1);\n  width: var( --puck-border-width-hairline );\n  height: 100%;\n}\n\n/* css-module:/home/runner/work/puck/puck/packages/core/components/DraggableComponent/styles.module.css/#css-module-data */\n._DraggableComponent_ckmoo_1 {\n  position: absolute;\n  pointer-events: none;\n}\n._DraggableComponent_ckmoo_1[popover] {\n  opacity: 0.75 !important;\n  background: transparent;\n  border: 0;\n  bottom: auto;\n  color: inherit;\n  margin: 0;\n  overflow: visible;\n  padding: 0;\n  right: auto;\n}\n._DraggableComponent-overlayWrapper_ckmoo_19 {\n  height: 100%;\n  width: 100%;\n  top: 0;\n  position: absolute;\n  pointer-events: none;\n  box-sizing: border-box;\n  z-index: 1;\n}\n._DraggableComponent-overlay_ckmoo_19 {\n  cursor: pointer;\n  height: 100%;\n  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;\n  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1);\n  width: 100%;\n}\n._DraggableComponent_ckmoo_1:focus-visible > ._DraggableComponent-overlayWrapper_ckmoo_19 {\n  outline: var(--puck-border-width-regular) solid var(--puck-color-focus-ring);\n}\n._DraggableComponent-loadingOverlay_ckmoo_51 {\n  background: var(--puck-color-surface);\n  color: var(--puck-color-text);\n  border-radius: var(--puck-radius-m);\n  display: flex;\n  padding: var(--puck-space-2);\n  top: var(--puck-space-2);\n  right: var(--puck-space-2);\n  position: absolute;\n  z-index: 1;\n  pointer-events: all;\n  box-sizing: border-box;\n  opacity: 0.8;\n  z-index: 1;\n}\n._DraggableComponent--hover_ckmoo_67 > ._DraggableComponent-overlayWrapper_ckmoo_19 > ._DraggableComponent-overlay_ckmoo_19 {\n  background: var( --puck-slot-component-color-overlay, var(--puck-color-selection-bg) );\n  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;\n}\n._DraggableComponent--isSelected_ckmoo_85 > ._DraggableComponent-overlayWrapper_ckmoo_19 > ._DraggableComponent-overlay_ckmoo_19 {\n  outline-color: var( --puck-slot-component-color-border-selected, var(--puck-color-selection-border) );\n}\n._DraggableComponent_ckmoo_1:has(._DraggableComponent--hover_ckmoo_67 > ._DraggableComponent-overlayWrapper_ckmoo_19) > ._DraggableComponent-overlayWrapper_ckmoo_19 {\n  display: none;\n}\n._DraggableComponent-actionsOverlay_ckmoo_102 {\n  position: sticky;\n  opacity: 0;\n  pointer-events: none;\n  z-index: 2;\n}\n._DraggableComponent--isSelected_ckmoo_85 ._DraggableComponent-actionsOverlay_ckmoo_102 {\n  opacity: 1;\n  pointer-events: auto;\n}\n._DraggableComponent-actions_ckmoo_102 {\n  position: absolute;\n  width: auto;\n  cursor: grab;\n  display: flex;\n  box-sizing: border-box;\n  transform-origin: right top;\n  min-height: 36px;\n}\n._DraggableComponent-actionsAction_ckmoo_124 {\n  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));\n  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));\n}\n\n/* css-module:/home/runner/work/puck/puck/packages/core/components/Drawer/styles.module.css/#css-module-data */\n._Drawer_1n90m_1 {\n  display: flex;\n  flex-direction: column;\n  font-family: var(--puck-font-family);\n  gap: var(--puck-space-3);\n}\n._Drawer-draggable_1n90m_8 {\n  position: relative;\n}\n._Drawer-draggableBg_1n90m_12 {\n  position: absolute;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  pointer-events: none;\n  z-index: -1;\n}\n._DrawerItem-draggable_1n90m_22 {\n  background: var(--puck-drawer-item-color-bg, var(--puck-color-surface));\n  color: var(--puck-drawer-item-color-text, var(--puck-color-text));\n  cursor: grab;\n  padding: var(--puck-drawer-item-space, var(--puck-space-3));\n  display: flex;\n  border: var(--puck-drawer-item-border-width, var(--puck-border-width-regular)) var(--puck-drawer-item-color-border, var(--puck-color-border)) solid;\n  border-radius: var(--puck-drawer-item-radius, var(--puck-radius-m));\n  font-size: var(--puck-drawer-item-font-size, var(--puck-font-size-xxs));\n  justify-content: space-between;\n  align-items: center;\n  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);\n}\n._DrawerItem--disabled_1n90m_38 ._DrawerItem-draggable_1n90m_22 {\n  background: var(--puck-color-surface-muted);\n  color: var(--puck-color-text-muted);\n  cursor: not-allowed;\n}\n._DrawerItem_1n90m_22:focus-visible {\n  outline: 0;\n}\n._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:focus-visible ._DrawerItem-draggable_1n90m_22 {\n  border-radius: var(--puck-radius-m);\n  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);\n  outline-offset: var(--puck-border-width-focus);\n}\n@media (hover: hover) and (pointer: fine) {\n  ._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:not(._DrawerItem--disabled_1n90m_38) ._DrawerItem-draggable_1n90m_22:hover {\n    background-color: var( --puck-drawer-item-color-bg-hover, var(--puck-color-interactive-soft-hover) );\n    color: var( --puck-drawer-item-color-text-hover, var(--puck-color-interactive) );\n    transition: none;\n  }\n}\n._DrawerItem-name_1n90m_72 {\n  overflow-x: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* css-module:/home/runner/work/puck/puck/packages/core/components/DropZone/styles.module.css/#css-module-data */\n._DropZone_wc2ks_1 {\n  position: relative;\n  height: 100%;\n  min-height: var(--puck-slot-min-empty-height);\n  outline-offset: calc(var(--puck-slot-border-width, var(--puck-border-width-focus)) * -1);\n  width: 100%;\n}\n._DropZone--hasChildren_wc2ks_11 {\n  min-height: 0;\n}\n._DropZone_wc2ks_1:empty {\n  min-height: var(--puck-slot-min-empty-height);\n}\n[data-puck-entry]:not([data-puck-dragging]) ._DropZone_wc2ks_1 {\n  transition: min-height var(--puck-duration-medium) var(--puck-ease-exit);\n}\n._DropZone--isAreaSelected_wc2ks_24,\n._DropZone--hoveringOverArea_wc2ks_25:not(._DropZone--isRootZone_wc2ks_25) {\n  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));\n  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));\n}\n._DropZone_wc2ks_1:empty {\n  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));\n  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));\n}\n._DropZone-item_wc2ks_39 {\n  position: relative;\n}\n._DropZone-linePlaceholder_wc2ks_43 {\n  background: var( --puck-slot-component-color-placeholder, var(--puck-color-line-placeholder) );\n  border-radius: calc(var(--puck-line-placeholder-width, 2px) / 2);\n  pointer-events: none;\n  position: absolute;\n  z-index: 1;\n}\n._DropZone-hitbox_wc2ks_55 {\n  position: absolute;\n  bottom: calc(var(--puck-space-3) * -1);\n  height: var(--puck-space-5);\n  width: 100%;\n  z-index: 1;\n}\n[data-puck-dragging] ._DropZone--isEnabled_wc2ks_63 {\n  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));\n}\n._DropZone_wc2ks_1 > *:not([data-puck-component]):not([data-puck-line-placeholder]) {\n  opacity: 0;\n}\nbody:has(._DropZone--isAnimating_wc2ks_74:empty) [data-puck-overlay] {\n  opacity: 0 !important;\n}\n\n/* css-module:/home/runner/work/puck/puck/packages/core/components/InlineTextField/styles.module.css/#css-module-data */\n._InlineTextField_blawx_1 {\n  cursor: text;\n  display: inline-block;\n  white-space: pre-wrap;\n  text-decoration: inherit;\n  overflow-wrap: inherit;\n}\n[data-dnd-dragging] ._InlineTextField_blawx_1 {\n  cursor: none;\n  caret-color: transparent;\n}\n[data-dnd-dragging] ._InlineTextField_blawx_1::selection {\n  display: none;\n}\n._InlineTextField_blawx_1:empty::before {\n  content: attr(data-placeholder);\n  opacity: 0.5;\n  pointer-events: none;\n}\n\n/* css-module:/home/runner/work/puck/puck/packages/core/components/Loader/styles.module.css/#css-module-data */\n@keyframes _loader-animation_1w5zn_1 {\n  0% {\n    transform: rotate(0deg) scale(1);\n  }\n  50% {\n    transform: rotate(180deg) scale(0.8);\n  }\n  100% {\n    transform: rotate(360deg) scale(1);\n  }\n}\n._Loader_1w5zn_13 {\n  background: transparent;\n  border-radius: var(--puck-radius-round);\n  border: var(--puck-border-width-focus) solid currentColor;\n  border-bottom-color: transparent;\n  display: inline-block;\n  animation: _loader-animation_1w5zn_1 1s 0s infinite linear;\n  animation-fill-mode: both;\n}\n\n/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/styles.module.css/#css-module-data */\n._RichTextMenu_1ve2j_1 {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: nowrap;\n}\n._RichTextMenu--form_1ve2j_7 {\n  border-top-left-radius: var(--puck-field-radius, var(--puck-radius-m));\n  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));\n  padding: var(--puck-field-richtext-menu-space-y, 6px) var(--puck-field-richtext-menu-space-x, 6px);\n  background-color: var( --puck-field-richtext-menu-color-bg, var(--puck-color-surface-subtle) );\n  position: relative;\n  scrollbar-width: none;\n  overflow-x: auto;\n}\n._RichTextMenu-group_1ve2j_21 {\n  display: flex;\n  align-items: space-between;\n  flex-direction: row;\n  flex-wrap: nowrap;\n  padding-inline: 6px;\n  gap: 2px;\n  position: relative;\n}\n._RichTextMenu-group_1ve2j_21:first-of-type {\n  padding-left: 0;\n}\n._RichTextMenu-group_1ve2j_21:last-of-type {\n  padding-right: 0;\n}\n._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 {\n  color: var(--puck-color-text-inverse);\n  gap: 0px;\n  flex-wrap: nowrap;\n}\n._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {\n  border-left: var(--puck-border-width-regular) solid var( --puck-field-richtext-menu-color-separator, var(--puck-color-border-muted) );\n}\n._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {\n  border-left: var(--puck-border-width-hairline) solid var(--puck-color-border-inverse);\n}\n\n/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/components/Control/styles.module.css/#css-module-data */\n._Control_id4pm_1 .lucide {\n  height: var(--puck-icon-size-m);\n  width: var(--puck-icon-size-m);\n}\n._Control--inline_id4pm_6 .lucide {\n  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));\n  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));\n}\n\n/* components/DraggableComponent/styles.css */\n[data-puck-component] * {\n  pointer-events: none;\n  user-select: none;\n  -webkit-user-select: none;\n}\n[data-puck-component] {\n  cursor: grab;\n  pointer-events: auto !important;\n  user-select: none;\n  -webkit-user-select: none;\n}\n[data-puck-dropzone] {\n  pointer-events: auto !important;\n}\n[data-puck-disabled] {\n  cursor: pointer;\n}\n[data-dnd-placeholder]:not([data-puck-line-drag] *) {\n  background: var( --puck-slot-component-color-placeholder, var(--puck-color-azure-06) ) !important;\n  border: none !important;\n  color: transparent !important;\n  opacity: 0.3 !important;\n  outline: none !important;\n  transition: none !important;\n}\n[data-dnd-placeholder]:not([data-puck-line-drag] *) *,\n[data-dnd-placeholder]:not([data-puck-line-drag] *)::after,\n[data-dnd-placeholder]:not([data-puck-line-drag] *)::before {\n  opacity: 0 !important;\n}\n[data-puck-line-drag] [data-dnd-placeholder] {\n  opacity: 0.4 !important;\n  outline: none !important;\n  transition: none !important;\n}\n[data-puck-line-drag] [data-dnd-dragging][data-puck-component] {\n  opacity: 0.9 !important;\n}\n[data-dnd-dragging][data-puck-component] {\n  pointer-events: none !important;\n  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var(--puck-slot-component-color-border-dragging, var(--puck-color-azure-09)) solid !important;\n  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1) !important;\n}\n[data-dnd-dragging][data-puck-component] > :first-child {\n  margin-top: 0 !important;\n}\n[data-dnd-dragging][data-puck-component] > :last-child {\n  margin-bottom: 0 !important;\n}\n\n/* lib/overlay-portal/styles.css */\n[data-puck-overlay-portal],\n[data-puck-overlay-portal] * {\n  pointer-events: auto !important;\n}\n[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal],\n[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal] * {\n  pointer-events: none !important;\n}\n[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:hover {\n  outline: 2px var(--puck-color-azure-09, #cfdff0) dashed;\n  outline-offset: 2px;\n}\n[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:focus-within {\n  outline: 2px var(--puck-color-azure-07, #88b0da) dashed;\n  outline-offset: 2px;\n}',document:o,id:"iframe-styles"}:null),(0,rb.useEffect)(()=>{let e;if(!i||!o)return()=>{};let a=[],l={},s=()=>{a.forEach(({mirror:e})=>{e.remove()}),a=[],Array.from(o.head.querySelectorAll(`[${p8}="true"]`)).forEach(e=>{e.remove()}),Object.keys(l).forEach(e=>{delete l[e]})},c=e=>a.findIndex(t=>t.original===e),u=(e,r=!1)=>(0,rH._)(null,null,function*(){let n;if("LINK"===e.nodeName&&r){(n=document.createElement("style")).type="text/css";let r=p7(e);r||(yield new Promise(t=>{let r=()=>{t(),e.removeEventListener("load",r)};e.addEventListener("load",r)}),r=p7(e));let o=(e=>{if(e)try{return Array.from(e.cssRules).map(e=>e.cssText).join("")}catch(t){console.warn("Access to stylesheet %s is denied. Ignoring…",e.href)}return""})(r);if(!o){t&&console.warn("Tried to load styles for link element, but couldn't find them. Skipping...");return}n.innerHTML=o,n.setAttribute("data-href",e.getAttribute("href"))}else n=e.cloneNode(!0);return n.setAttribute(p8,"true"),n}),d=new MutationObserver(e=>{e.forEach(e=>{"childList"===e.type&&(e.addedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let r=e.nodeType===Node.TEXT_NODE?e.parentElement:e;r&&p9(r)&&setTimeout(()=>(0,rH._)(null,null,function*(){let e=c(r);if(e>-1){t&&console.log("Tried to add an element that was already mirrored. Updating instead..."),a[e].mirror.innerText=r.innerText;return}let n=yield u(r);if(!n)return;let i=(0,cd.default)(n.outerHTML);if(l[i]){t&&console.log("iframe already contains element that is being mirrored. Skipping...");return}l[i]=!0,o.head.append(n),a.push({original:r,mirror:n}),t&&console.log(`Added style node ${r.outerHTML}`)}),0)}}),e.removedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let r=e.nodeType===Node.TEXT_NODE?e.parentElement:e;r&&r.matches(p6)&&!p4(r)&&setTimeout(()=>(e=>{var r,n;let o=c(e);if(-1===o){t&&console.log("Tried to remove an element that did not exist. Skipping...");return}let i=(0,cd.default)(e.outerHTML);null==(n=null==(r=a[o])?void 0:r.mirror)||n.remove(),delete l[i],t&&console.log(`Removed style node ${e.outerHTML}`)})(r),0)}}))})});if(!n)return r(),()=>{d.disconnect(),s()};let p=i.parent.document,h=(e=[],p.querySelectorAll(p6).forEach(t=>{p9(t)&&e.push(t)}),e),f=[],v=0;return he(p.getElementsByTagName("html")[0],o.documentElement),he(p.getElementsByTagName("body")[0],o.body),Promise.all(h.map((e,t)=>(0,rH._)(null,null,function*(){if("LINK"===e.nodeName){let t=e.href;if(f.indexOf(t)>-1)return;f.push(t)}let t=yield u(e);if(t)return a.push({original:e,mirror:t}),t}))).then(e=>{let t=e.filter(e=>void 0!==e);t.forEach(e=>{e.onload=()=>{(v+=1)>=t.length&&r()},e.onerror=()=>{let n=e instanceof HTMLLinkElement?e.href:void 0;console.warn(`AutoFrame couldn't load a stylesheet${n?`: ${n}`:""}. This can happen if the parent document's stylesheet is blocked by the iframe's CSP, returns a non-2xx status, or fails to reach the network.`),(v+=1)>=t.length&&r()}}),o.head.querySelectorAll(`[${p8}="true"]`).forEach(e=>{e.remove()}),o.head.append(...t),t.forEach(e=>{"STYLE"===e.nodeName&&(v+=1)}),v>=t.length&&r(),d.observe(p.head,{childList:!0,subtree:!0}),t.forEach(e=>{l[(0,cd.default)(e.outerHTML)]=!0})}),()=>{d.disconnect(),s()}},[n]),(0,rq.jsx)(rq.Fragment,{children:e})},hr=(0,rb.createContext)({}),hn=()=>(0,rb.useContext)(hr);function ho(e){var{children:t,className:r,debug:n,id:o,onReady:i=()=>{},onNotReady:a=()=>{},frameRef:l,syncHostStyles:s=!0}=e,c=(0,rH.H)(e,["children","className","debug","id","onReady","onNotReady","frameRef","syncHostStyles"]);let[u,d]=(0,rb.useState)(!1),[p,h]=(0,rb.useState)({}),[f,v]=(0,rb.useState)(),[g,m]=(0,rb.useState)(!1);return(0,rb.useEffect)(()=>{u&&m(!s)},[u,s]),(0,rb.useEffect)(()=>{var e;if(l.current){let t=l.current.contentDocument,r=l.current.contentWindow;h({document:t||void 0,window:r||void 0}),v(null==(e=l.current.contentDocument)?void 0:e.getElementById("frame-root")),t&&r&&g?i():a()}},[l,u,g]),(0,rq.jsx)("iframe",(0,rH.s)((0,rH.X)({},c),{className:r,id:o,srcDoc:'<!DOCTYPE html><html><head></head><body><div id="frame-root" data-puck-entry translate="no" class="notranslate"></div></body></html>',ref:l,onLoad:()=>{d(!0)},children:(0,rq.jsx)(hr.Provider,{value:p,children:u&&f&&(0,rq.jsx)(ht,{debug:n,onStylesLoaded:()=>m(!0),syncHostStyles:s,children:(0,lw.createPortal)(t,f)})})}))}ho.displayName="AutoFrame",(0,rH.$)();var hi=()=>{let e=(0,rR.mm)(e=>e.config),t=(0,rR.mm)(e=>e.metadata),r=(0,rR.mm)(e=>e.state.data),n=(0,rR.mm)(e=>e.fieldTransforms);return(0,rq.jsx)(dU,{data:r,config:e,metadata:t,fieldTransforms:n})};(0,rH.$)();var ha=()=>{var e,t;let r=(0,rR.mm)(rV(e=>{var t;return null==(t=e.state.indexes.nodes.root)?void 0:t.flatData.props})),n=(0,rR.mm)(e=>e.config),o=(0,rR.mm)(e=>e.metadata),i=dC({component:(0,rb.useMemo)(()=>{let e=(0,rw.f)({props:null!=r?r:{}});return(0,rw.B)(e)},[r])}),a=(0,rb.useMemo)(()=>(0,rH.s)((0,rH.X)({},i),{children:(0,rq.jsx)(dq,{zone:rw.i}),puck:{renderDropZone:dq,isEditing:!0,dragRef:null,metadata:o},editMode:!0}),[i,o]);return(null==(e=n.root)?void 0:e.render)?null==(t=n.root)?void 0:t.render((0,rH.s)((0,rH.X)({},a),{id:"puck-root"})):(0,rq.jsx)(rq.Fragment,{children:a.children})};(0,rH.$)();var hl=(0,ry.f)("PuckPreview",{PuckPreview:"_PuckPreview_zbic3_1","PuckPreview-frame":"_PuckPreview-frame_zbic3_6"}),hs=({id:e="puck-preview"})=>{let t,r,n,o,i=(0,rR.mm)(e=>e.dispatch),a=(0,rR.mm)(e=>e.setStatus),l=(0,rR.mm)(e=>e.iframe),s=(0,rR.mm)(e=>e.overrides),c=(0,rR.mm)(e=>"edit"===e.state.ui.previewMode),u=(0,rb.useMemo)(()=>s.iframe,[s]),d=(0,rb.useRef)(null);t=(0,rR.mm)(e=>e.status),(0,rb.useEffect)(()=>{if(d.current&&"READY"===t){var e;let t=d.current,r=e=>{let r=new de("pointermove",(0,rH.s)((0,rH.X)({},e),{bubbles:!0,cancelable:!1,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,originalTarget:e.target}));t.dispatchEvent(r)},n=()=>{var e;null==(e=t.contentDocument)||e.removeEventListener("pointermove",r)};return n(),null==(e=t.contentDocument)||e.addEventListener("pointermove",r,{capture:!0}),()=>{n()}}},[t]),r=(0,rR.mm)(e=>e.state.ui.previewMode),n=(0,rR.mm)(e=>e.status),o=(0,rR.mm)(e=>e.iframe.enabled),(0,rb.useEffect)(()=>{var e,t;let n=o?null==(t=null==(e=d.current)?void 0:e.contentDocument)?void 0:t.querySelector("[data-puck-entry]"):d.current;null==n||n.setAttribute("data-puck-preview-mode",r)},[r,n,o]);let p=c?(0,rq.jsx)(ha,{}):(0,rq.jsx)(hi,{});return(0,rb.useEffect)(()=>{l.enabled||a("READY")},[l.enabled]),(0,rq.jsx)("div",{className:hl(),id:e,"data-puck-preview":!0,onClick:e=>{let t=e.target;t.hasAttribute("data-puck-component")||t.hasAttribute("data-puck-dropzone")||t.hasAttribute("data-puck-overlay-portal")||t.closest("[data-puck-viewport-controls]")||i({type:"setUi",ui:{itemSelector:null}})},children:l.enabled?(0,rq.jsx)(ho,{id:"preview-frame",className:hl("frame"),"data-rfd-iframe":!0,syncHostStyles:l.syncHostStyles,onReady:()=>{a("READY")},onNotReady:()=>{a("MOUNTED")},frameRef:d,children:(0,rq.jsx)(hr.Consumer,{children:({document:e})=>u?(0,rq.jsx)(u,{document:e,children:p}):p})}):(0,rq.jsx)("div",{id:"preview-frame",className:`${hl("frame")} notranslate`,ref:d,"data-puck-entry":!0,translate:"no",children:p})})};(0,rH.$)(),(0,rH.$)();var hc=(e,t)=>r=>{let n=t?t(r):r.children;return e?e((0,rH.s)((0,rH.X)({},r),{children:n})):n};(0,rH.$)(),(0,rH.$)();var hu={Puck:"_Puck_tzaxg_19","Puck-portal":"_Puck-portal_tzaxg_31",PuckLayout:"_PuckLayout_tzaxg_36","PuckLayout-inner":"_PuckLayout-inner_tzaxg_40","Puck--hidePlugins":"_Puck--hidePlugins_tzaxg_73","PuckLayout--mounted":"_PuckLayout--mounted_tzaxg_78","PuckLayout--mobilePanelHeightToggle":"_PuckLayout--mobilePanelHeightToggle_tzaxg_82","PuckLayout--leftSideBarVisible":"_PuckLayout--leftSideBarVisible_tzaxg_82","PuckLayout--isExpanded":"_PuckLayout--isExpanded_tzaxg_90","PuckLayout--mobilePanelHeightMinContent":"_PuckLayout--mobilePanelHeightMinContent_tzaxg_110","PuckLayout--rightSideBarVisible":"_PuckLayout--rightSideBarVisible_tzaxg_137","PuckLayout-mounted":"_PuckLayout-mounted_tzaxg_156","PuckLayout-nav":"_PuckLayout-nav_tzaxg_197","PuckLayout-header":"_PuckLayout-header_tzaxg_217",PuckPluginTab:"_PuckPluginTab_tzaxg_231","PuckPluginTab--visible":"_PuckPluginTab--visible_tzaxg_237","PuckPluginTab-body":"_PuckPluginTab-body_tzaxg_243"};(0,rH.$)();var hd=({children:e})=>(0,rq.jsx)(rq.Fragment,{children:e});(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var hp=(0,ry.f)("MenuBar",{MenuBar:"_MenuBar_1hxnj_1","MenuBar--menuOpen":"_MenuBar--menuOpen_1hxnj_14","MenuBar-inner":"_MenuBar-inner_1hxnj_29","MenuBar-history":"_MenuBar-history_1hxnj_45"});function hh({menuOpen:e=!1,renderHeaderActions:t,setMenuOpen:r}){let n=(0,rR.mm)(e=>e.history.back),o=(0,rR.mm)(e=>e.history.forward),i=(0,rR.mm)(e=>e.history.hasFuture()),a=(0,rR.mm)(e=>e.history.hasPast()),l=(0,rR.mP)("header-undo"),s=(0,rR.mP)("header-redo");return(0,rq.jsx)("div",{className:hp({menuOpen:e}),onClick:e=>{var t;let n=e.target;!window.matchMedia("(min-width: 638px)").matches&&"A"===n.tagName&&(null==(t=n.getAttribute("href"))?void 0:t.startsWith("#"))&&r(!1)},children:(0,rq.jsxs)("div",{className:hp("inner"),children:[(0,rq.jsxs)("div",{className:hp("history"),children:[(0,rq.jsx)(rR.eu,{type:"button",title:l,disabled:!a,onClick:n,children:(0,rq.jsx)(rR.Oo,{size:21})}),(0,rq.jsx)(rR.eu,{type:"button",title:s,disabled:!i,onClick:o,children:(0,rq.jsx)(rR.wj,{size:21})})]}),(0,rq.jsx)(rq.Fragment,{children:t&&t()})]})})}(0,rH.$)();var hf=(0,ry.f)("PuckHeader",{PuckHeader:"_PuckHeader_c2nei_1","PuckHeader--hidePlugins":"_PuckHeader--hidePlugins_c2nei_21","PuckHeader-inner":"_PuckHeader-inner_c2nei_26","PuckHeader-toggle":"_PuckHeader-toggle_c2nei_46","PuckHeader-rightSideBarToggle":"_PuckHeader-rightSideBarToggle_c2nei_52","PuckHeader-leftSideBarToggle":"_PuckHeader-leftSideBarToggle_c2nei_53","PuckHeader-title":"_PuckHeader-title_c2nei_64","PuckHeader-path":"_PuckHeader-path_c2nei_68","PuckHeader-tools":"_PuckHeader-tools_c2nei_75","PuckHeader-menuButton":"_PuckHeader-menuButton_c2nei_81","PuckHeader--menuOpen":"_PuckHeader--menuOpen_c2nei_86"}),hv=(0,rb.memo)(({hidePlugins:e})=>{let{onPublish:t,renderHeader:r,renderHeaderActions:n,headerTitle:o,headerPath:i,iframe:a}=hK(),l=(0,rR.mm)(e=>e.dispatch),s=(0,rR.jG)(),c=(0,rb.useMemo)(()=>r?(console.warn("`renderHeader` is deprecated. Please use `overrides.header` and the `usePuck` hook instead"),e=>{var{actions:t}=e,n=(0,rH.H)(e,["actions"]);let o=(0,rR.mm)(e=>e.state);return(0,rq.jsx)(r,(0,rH.s)((0,rH.X)({},n),{dispatch:l,state:o,children:t}))}):hd,[r]),u=(0,rb.useMemo)(()=>n?(console.warn("`renderHeaderActions` is deprecated. Please use `overrides.headerActions` and the `usePuck` hook instead."),e=>{let t=(0,rR.mm)(e=>e.state);return(0,rq.jsx)(n,(0,rH.s)((0,rH.X)({},e),{dispatch:l,state:t}))}):hd,[n]),d=(0,rR.mm)(e=>e.overrides.header||c),p=(0,rR.mm)(e=>e.overrides.headerActions||u),[h,f]=(0,rb.useState)(!1),v=(0,rR.mm)(e=>{var t,r;return null!=(r=(null==(t=e.state.indexes.nodes.root)?void 0:t.data).props.title)?r:""}),g=(0,rR.mm)(e=>e.state.ui.leftSideBarVisible),m=(0,rR.mm)(e=>e.state.ui.rightSideBarVisible),b=(0,rb.useCallback)(e=>{let t=window.matchMedia("(min-width: 638px)").matches,r="left"===e?g:m;l({type:"setUi",ui:(0,rH.X)({[`${e}SideBarVisible`]:!r},t?{}:{["left"===e?"rightSideBarVisible":"leftSideBarVisible"]:!1})})},[l,g,m]),_=(0,rR.mP)("header-publish"),k=(0,rR.mP)("label-page"),x=(0,rR.mP)("header-toggle-leftsidebar"),y=(0,rR.mP)("header-toggle-rightsidebar"),w=(0,rR.mP)("header-toggle-menubar");return(0,rq.jsx)(d,{actions:(0,rq.jsx)(rq.Fragment,{children:(0,rq.jsx)(p,{children:(0,rq.jsx)(cg,{onClick:()=>{let e=s.getState().state.data;t&&t(e)},icon:(0,rq.jsx)(rR.LG,{size:"14px"}),children:_})})}),children:(0,rq.jsx)("header",{className:hf({leftSideBarVisible:g,rightSideBarVisible:m,hidePlugins:e}),children:(0,rq.jsxs)("div",{className:hf("inner"),children:[(0,rq.jsxs)("div",{className:hf("toggle"),children:[(0,rq.jsx)("div",{className:hf("leftSideBarToggle"),children:(0,rq.jsx)(rR.eu,{type:"button",onClick:()=>{b("left")},title:x,children:(0,rq.jsx)(rR.hf,{focusable:"false"})})}),(0,rq.jsx)("div",{className:hf("rightSideBarToggle"),children:(0,rq.jsx)(rR.eu,{type:"button",onClick:()=>{b("right")},title:y,children:(0,rq.jsx)(rR.jv,{focusable:"false"})})})]}),(0,rq.jsx)("div",{className:hf("title"),children:(0,rq.jsxs)(ud,{rank:"2",size:"xs",children:[o||v||k,i&&(0,rq.jsxs)(rq.Fragment,{children:[" ",(0,rq.jsx)("code",{className:hf("path"),children:i})]})]})}),(0,rq.jsxs)("div",{className:hf("tools"),children:[(0,rq.jsx)("div",{className:hf("menuButton"),children:(0,rq.jsx)(rR.eu,{type:"button",onClick:()=>f(!h),title:w,children:h?(0,rq.jsx)(rR.Fh,{focusable:"false"}):(0,rq.jsx)(rR.N8,{focusable:"false"})})}),(0,rq.jsx)(hh,{dispatch:l,onPublish:t,menuOpen:h,renderHeaderActions:()=>(0,rq.jsx)(p,{children:(0,rq.jsx)(cg,{onClick:()=>{let e=s.getState().state.data;t&&t(e)},icon:(0,rq.jsx)(rR.LG,{size:"14px"}),children:_})}),setMenuOpen:f})]})]})})})});(0,rH.$)(),(0,rH.$)();var hg=(0,ry.f)("SidebarSection",{SidebarSection:"_SidebarSection_1fbnz_1","SidebarSection-title":"_SidebarSection-title_1fbnz_12","SidebarSection--noBorderTop":"_SidebarSection--noBorderTop_1fbnz_25","SidebarSection-content":"_SidebarSection-content_1fbnz_29","SidebarSection-breadcrumbLabel":"_SidebarSection-breadcrumbLabel_1fbnz_38","SidebarSection-breadcrumbs":"_SidebarSection-breadcrumbs_1fbnz_67","SidebarSection-breadcrumb":"_SidebarSection-breadcrumb_1fbnz_38","SidebarSection-heading":"_SidebarSection-heading_1fbnz_79","SidebarSection-loadingOverlay":"_SidebarSection-loadingOverlay_1fbnz_83"}),hm=({children:e,title:t,background:r,showBreadcrumbs:n,noBorderTop:o,isLoading:i})=>(0,rq.jsxs)("div",{className:hg({noBorderTop:o}),style:{background:r},children:[(0,rq.jsx)("div",{className:hg("title"),children:(0,rq.jsxs)("div",{className:hg("breadcrumbs"),children:[n&&(0,rq.jsx)(pB,{}),(0,rq.jsx)("div",{className:hg("heading"),children:(0,rq.jsx)(ud,{rank:"2",size:"xs",children:t})})]})}),(0,rq.jsx)("div",{className:hg("content"),children:e}),i&&(0,rq.jsx)("div",{className:hg("loadingOverlay"),children:(0,rq.jsx)(rR.cD,{size:32})})]});(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var hb={ViewportControls:"_ViewportControls_v26yb_1","ViewportControls--fullScreen":"_ViewportControls--fullScreen_v26yb_5","ViewportControls-toggleButton":"_ViewportControls-toggleButton_v26yb_14","ViewportControls-actions":"_ViewportControls-actions_v26yb_39","ViewportControls-actionsInner":"_ViewportControls-actionsInner_v26yb_43","ViewportControls--isExpanded":"_ViewportControls--isExpanded_v26yb_67","ViewportControls-divider":"_ViewportControls-divider_v26yb_72","ViewportControls-zoomSelect":"_ViewportControls-zoomSelect_v26yb_79","ViewportControls-zoom":"_ViewportControls-zoom_v26yb_79","ViewportButton-inner":"_ViewportButton-inner_v26yb_110","ViewportButton--isActive":"_ViewportButton--isActive_v26yb_118"},h_={Smartphone:(0,rq.jsx)(rR.Ik,{size:16}),Tablet:(0,rq.jsx)(rR.M2,{size:16}),Monitor:(0,rq.jsx)(rR.im,{size:16}),FullWidth:(0,rq.jsx)(rR.yk,{size:16})},hk=(0,ry.f)("ViewportControls",hb),hx=(0,ry.f)("ViewportButton",hb),hy=({children:e,title:t,onClick:r,isActive:n,disabled:o})=>(0,rq.jsx)("span",{className:hx({isActive:n}),suppressHydrationWarning:!0,children:(0,rq.jsx)(rR.eu,{type:"button",title:t,disabled:o||n,onClick:r,suppressHydrationWarning:!0,children:(0,rq.jsx)("span",{className:hx("inner"),children:e})})}),hw=[{label:"25%",value:.25},{label:"50%",value:.5},{label:"75%",value:.75},{label:"100%",value:1},{label:"125%",value:1.25},{label:"150%",value:1.5},{label:"200%",value:2}],hI=({viewport:e,isActive:t,onClick:r})=>{var n;let o=(0,rR.mP)("viewport-switch",{label:null!=(n=e.label)?n:""}),i=(0,rR.mP)("viewport-switch-default");return(0,rq.jsx)(hy,{title:e.label?o:i,onClick:r,isActive:t,children:"string"==typeof e.icon?h_[e.icon]||e.icon:e.icon||h_.Smartphone})},hS=({autoZoom:e,zoom:t,onViewportChange:r,onZoom:n,fullScreen:o})=>{var i,a;let l=(0,rR.mm)(e=>e.viewports),s=(0,rR.mm)(e=>e.state.ui.viewports),c=hw.find(t=>t.value===e),u=(0,rR.mP)("viewport-zoom-auto",{zoom:(100*e).toFixed(0)}),d=(0,rb.useMemo)(()=>[...hw,...c?[]:[{value:e,label:u}]].filter(t=>t.value<=e).sort((e,t)=>e.value>t.value?1:-1),[e,u]),[p,h]=(0,rb.useState)(s.current.width);(0,rb.useEffect)(()=>{h(s.current.width)},[s.current]);let[f,v]=(0,rb.useState)(!1),g=(0,rR.mP)("viewport-zoom-out"),m=(0,rR.mP)("viewport-zoom-in"),b=(0,rR.mP)("viewport-toggle-menu");return(0,rq.jsxs)("div",{className:hk({isExpanded:f,fullScreen:o}),suppressHydrationWarning:!0,"data-puck-viewport-controls":!0,children:[(0,rq.jsx)("div",{className:hk("actions"),children:(0,rq.jsxs)("div",{className:hk("actionsInner"),children:[l.map((e,t)=>(0,rq.jsx)(hI,{viewport:e,onClick:()=>{h(e.width),r(e)},isActive:p===e.width},t)),(0,rq.jsx)("div",{className:hk("divider")}),(0,rq.jsx)(hy,{title:g,disabled:t<=(null==(i=d[0])?void 0:i.value),onClick:()=>{n(d[Math.max(d.findIndex(e=>e.value===t)-1,0)].value)},children:(0,rq.jsx)(rR.v,{size:16})}),(0,rq.jsx)(hy,{title:m,disabled:t>=(null==(a=d[d.length-1])?void 0:a.value),onClick:()=>{n(d[Math.min(d.findIndex(e=>e.value===t)+1,d.length-1)].value)},children:(0,rq.jsx)(rR.Em,{size:16})}),(0,rq.jsxs)("div",{className:hk("zoom"),children:[(0,rq.jsx)("div",{className:hk("divider")}),(0,rq.jsx)("select",{className:hk("zoomSelect"),value:t.toString(),onChange:e=>{n(parseFloat(e.currentTarget.value))},children:d.map(e=>(0,rq.jsx)("option",{value:e.value,label:e.label},e.label))})]})]})}),(0,rq.jsx)("button",{className:hk("toggleButton"),title:b,onClick:()=>v(e=>!e),children:f?(0,rq.jsx)(rR.X,{size:16}):(0,rq.jsx)(rR.im,{size:16})})]})};(0,rH.$)(),(0,rH.$)();var hz=(0,rb.createContext)(null),hj=({children:e})=>{let t=(0,rb.useRef)(null),r=(0,rb.useMemo)(()=>({frameRef:t}),[]);return(0,rq.jsx)(hz.Provider,{value:r,children:e})},hE=()=>{let e=(0,rb.useContext)(hz);if(null===e)throw Error("useCanvasFrame must be used within a FrameProvider");return e},hC=(0,ry.f)("PuckCanvas",{PuckCanvas:"_PuckCanvas_zw9iy_1","PuckCanvas-controls":"_PuckCanvas-controls_zw9iy_18","PuckCanvas--fullScreen":"_PuckCanvas--fullScreen_zw9iy_23","PuckCanvas-inner":"_PuckCanvas-inner_zw9iy_34","PuckCanvas-root":"_PuckCanvas-root_zw9iy_43","PuckCanvas--ready":"_PuckCanvas--ready_zw9iy_68","PuckCanvas-loader":"_PuckCanvas-loader_zw9iy_73","PuckCanvas--showLoader":"_PuckCanvas--showLoader_zw9iy_84"}),hM=()=>{var e;let{frameRef:t}=hE(),r=(0,rR.Hb)(t),{viewports:n=rx.U,ui:o}=hK(),{dispatch:i,overrides:a,setUi:l,zoomConfig:s,setZoomConfig:c,status:u,iframe:d,_experimentalFullScreenCanvas:p}=(0,rR.mm)(rV(e=>({dispatch:e.dispatch,overrides:e.overrides,setUi:e.setUi,zoomConfig:e.zoomConfig,setZoomConfig:e.setZoomConfig,status:e.status,iframe:e.iframe,_experimentalFullScreenCanvas:e._experimentalFullScreenCanvas}))),{leftSideBarVisible:h,rightSideBarVisible:f,leftSideBarWidth:v,rightSideBarWidth:g,viewports:m}=(0,rR.mm)(rV(e=>({leftSideBarVisible:e.state.ui.leftSideBarVisible,rightSideBarVisible:e.state.ui.rightSideBarVisible,leftSideBarWidth:e.state.ui.leftSideBarWidth,rightSideBarWidth:e.state.ui.rightSideBarWidth,viewports:e.state.ui.viewports}))),[b,_]=(0,rb.useState)(!1),k=(0,rb.useRef)(!1),x=(0,rb.useMemo)(()=>({children:e})=>(0,rq.jsx)(rq.Fragment,{children:e}),[]),y=(0,rb.useMemo)(()=>a.preview||x,[a]),w=(0,rb.useCallback)(()=>{if(t.current){let e=t.current,r=(0,rR.T4)(e);return{width:r.contentBox.width,height:r.contentBox.height}}return{width:0,height:0}},[t]);(0,rb.useEffect)(()=>{r()},[t,h,f,v,g,m]),(0,rb.useEffect)(()=>{let{height:e}=w();"auto"===m.current.height&&c((0,rH.s)((0,rH.X)({},s),{rootHeight:e/s.zoom}))},[s.zoom,w,c]),(0,rb.useEffect)(()=>{r()},[m.current.width,m]),(0,rb.useEffect)(()=>{if(!t.current)return;let e=new ResizeObserver(()=>{k.current||r()});return e.observe(t.current),()=>{e.disconnect()}},[t.current]);let[I,S]=(0,rb.useState)(!1);(0,rb.useEffect)(()=>{setTimeout(()=>{S(!0)},500)},[]);let z=(0,rR.jG)();return(0,rb.useEffect)(()=>{var e,r;if("u"<typeof window||(null==(e=null==o?void 0:o.viewports)?void 0:e.current))return;let i=window.innerWidth,a=null==(r=t.current)?void 0:r.getBoundingClientRect().width;if(!i||!a||0===n.length)return;let l=Object.values(n).find(e=>"100%"===e.width),s=Object.entries(n).filter(([e,t])=>"100%"!==t.width).map(([e,t])=>({key:e,diff:Math.abs(i-("string"==typeof t.width?i:t.width)),value:t})).sort((e,t)=>e.diff>t.diff?1:-1)[0].value;if(s.width<a&&l&&(s=l),d.enabled){let e=z.getState(),t={state:(0,rH.s)((0,rH.X)({},e.state),{ui:(0,rH.s)((0,rH.X)({},e.state.ui),{viewports:(0,rH.s)((0,rH.X)({},e.state.ui.viewports),{current:(0,rH.s)((0,rH.X)({},e.state.ui.viewports.current),{height:(null==s?void 0:s.height)||"auto",width:null==s?void 0:s.width})})})})},r=e.history;1===e.history.histories.length&&(r=(0,rH.s)((0,rH.X)({},r),{histories:[t]})),z.setState((0,rH.s)((0,rH.X)({},t),{history:r}))}},[n,t.current,d,z,null==(e=null==o?void 0:o.viewports)?void 0:e.current]),(0,rq.jsxs)("div",{className:hC({ready:"READY"===u||!d.enabled||!d.waitForStyles,showLoader:I,fullScreen:p}),onClick:e=>{let t=e.target;t.hasAttribute("data-puck-component")||t.hasAttribute("data-puck-dropzone")||t.hasAttribute("data-puck-overlay-portal")||t.closest("[data-puck-viewport-controls]")||i({type:"setUi",ui:{itemSelector:null},recordHistory:!1})},children:[m.controlsVisible&&d.enabled&&(0,rq.jsx)("div",{className:hC("controls"),children:(0,rq.jsx)(hS,{fullScreen:p,autoZoom:s.autoZoom,zoom:s.zoom,onViewportChange:e=>{_(!0),k.current=!0;let t=(0,rH.s)((0,rH.X)({},e),{height:e.height||"auto",zoom:s.zoom});l({viewports:(0,rH.s)((0,rH.X)({},m),{current:t})}),r({viewports:(0,rH.s)((0,rH.X)({},m),{current:t})})},onZoom:e=>{_(!0),k.current=!0,c((0,rH.s)((0,rH.X)({},s),{zoom:e}))}})}),(0,rq.jsxs)("div",{className:hC("inner"),ref:t,children:[(0,rq.jsx)("div",{className:hC("root"),style:{width:d.enabled?m.current.width:"100%",height:s.rootHeight,transform:d.enabled?`scale(${s.zoom})`:void 0,transition:b?"width 150ms ease-out, height 150ms ease-out, transform 150ms ease-out":"",overflow:d.enabled?void 0:"auto"},suppressHydrationWarning:!0,id:"puck-canvas-root",onTransitionEnd:()=>{_(!1),k.current=!1},children:(0,rq.jsx)(y,{children:(0,rq.jsx)(hs,{})})}),(0,rq.jsx)("div",{className:hC("loader"),children:(0,rq.jsx)(rR.cD,{size:24})})]})]})};function hA(e,t){let[r,n]=(0,rb.useState)(null),o=(0,rb.useRef)(null),i=(0,rR.mm)(t=>"left"===e?t.state.ui.leftSideBarWidth:t.state.ui.rightSideBarWidth);return(0,rb.useEffect)(()=>{if("u">typeof window&&!i)try{let r=localStorage.getItem("puck-sidebar-widths");if(r){let n=JSON.parse(r)[e],o="left"===e?"leftSideBarWidth":"rightSideBarWidth";n&&t({type:"setUi",ui:{[o]:n}})}}catch(t){console.error(`Failed to load ${e} sidebar width from localStorage`,t)}},[t,e,i]),(0,rb.useEffect)(()=>{void 0!==i&&n(i)},[i]),{width:r,setWidth:n,sidebarRef:o,handleResizeEnd:(0,rb.useCallback)(r=>{t({type:"setUi",ui:{["left"===e?"leftSideBarWidth":"rightSideBarWidth"]:r}});let n={};try{let e=localStorage.getItem("puck-sidebar-widths");n=e?JSON.parse(e):{}}catch(t){console.error(`Failed to save ${e} sidebar width to localStorage`,t)}finally{localStorage.setItem("puck-sidebar-widths",JSON.stringify((0,rH.s)((0,rH.X)({},n),{[e]:r})))}window.dispatchEvent(new CustomEvent("viewportchange",{bubbles:!0,cancelable:!1}))},[t,e])}}(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var hP=(0,ry.f)("ResizeHandle",{ResizeHandle:"_ResizeHandle_144bf_2","ResizeHandle--left":"_ResizeHandle--left_144bf_16","ResizeHandle--right":"_ResizeHandle--right_144bf_20"}),hO=({position:e,sidebarRef:t,onResize:r,onResizeEnd:n})=>{let{frameRef:o}=hE(),i=(0,rR.Hb)(o),a=(0,rb.useRef)(null),l=(0,rb.useRef)(!1),s=(0,rb.useRef)(0),c=(0,rb.useRef)(0),u=(0,rb.useRef)(null),d=(0,rb.useCallback)(t=>{if(!l.current)return;let n=t.clientX-s.current;r(Math.max(192,"left"===e?c.current+n:c.current-n)),t.preventDefault()},[r,e]),p=(0,rb.useCallback)(()=>{var e,r;l.current&&(null==(e=u.current)||e.call(u),n((null==(r=t.current)?void 0:r.getBoundingClientRect().width)||0),i())},[n]),h=(0,rb.useCallback)(e=>{var r;l.current=!0,s.current=e.clientX,c.current=(null==(r=t.current)?void 0:r.getBoundingClientRect().width)||0,document.body.style.cursor="col-resize",document.body.style.userSelect="none";let n=document.createElement("div");n.id="resize-overlay",n.setAttribute("data-resize-overlay",""),document.body.appendChild(n),document.addEventListener("mousemove",d),document.addEventListener("mouseup",p),u.current=()=>{l.current=!1,document.body.style.cursor="",document.body.style.userSelect="",n.remove(),document.removeEventListener("mousemove",d),document.removeEventListener("mouseup",p),u.current=null},e.preventDefault()},[e,d,p]);return(0,rb.useEffect)(()=>()=>{var e;return null==(e=u.current)?void 0:e.call(u)},[]),(0,rq.jsx)("div",{ref:a,className:hP({[e]:!0}),onMouseDown:h})};(0,rH.$)();var hT=(0,ry.f)("Sidebar",{Sidebar:"_Sidebar_16oed_1","Sidebar--isVisible":"_Sidebar--isVisible_16oed_10","Sidebar--left":"_Sidebar--left_16oed_14","Sidebar--right":"_Sidebar--right_16oed_34","Sidebar-resizeHandle":"_Sidebar-resizeHandle_16oed_51"}),hD=({position:e,sidebarRef:t,isVisible:r,onResize:n,onResizeEnd:o,children:i})=>(0,rq.jsxs)(rq.Fragment,{children:[(0,rq.jsx)("div",{ref:t,className:hT({[e]:!0,isVisible:r}),children:i}),r&&(0,rq.jsx)("div",{className:`${hT("resizeHandle")}`,children:(0,rq.jsx)(hO,{position:e,sidebarRef:t,onResize:n,onResizeEnd:o})})]});(0,rH.$)(),(0,rH.$)(),(0,rH.$)();var hL={Nav:"_Nav_vll2r_1","Nav-list":"_Nav-list_vll2r_5","Nav-mobileActions":"_Nav-mobileActions_vll2r_23","NavItem-link":"_NavItem-link_vll2r_39",NavItem:"_NavItem_vll2r_39","NavItem-linkIcon":"_NavItem-linkIcon_vll2r_90","NavItem--active":"_NavItem--active_vll2r_100","NavItem--mobileOnly":"_NavItem--mobileOnly_vll2r_136","NavItem--desktopOnly":"_NavItem--desktopOnly_vll2r_141"},hF=(0,ry.f)("Nav",hL),h$=(0,ry.f)("NavItem",hL),hB=({label:e,icon:t,onClick:r,isActive:n,mobileOnly:o,desktopOnly:i})=>(0,rq.jsx)("li",{className:h$({active:n,mobileOnly:o,desktopOnly:i}),children:r&&(0,rq.jsxs)("div",{className:h$("link"),onClick:r,children:[t&&(0,rq.jsx)("span",{className:h$("linkIcon"),children:t}),(0,rq.jsx)("span",{className:h$("linkLabel"),children:e})]})}),hN=({items:e,mobileActions:t})=>(0,rq.jsxs)("nav",{className:hF(),children:[(0,rq.jsx)("ul",{className:hF("list"),children:Object.entries(e).map(([e,t])=>(0,rq.jsx)(hB,(0,rH.X)({},t),e))}),t&&(0,rq.jsx)("div",{className:hF("mobileActions"),children:t})]});(0,rH.$)();var hR=e=>(0,rH.X)({enabled:!0,waitForStyles:!0,syncHostStyles:!0},e),hW=(0,ry.f)("Puck",hu),hH=(0,ry.f)("PuckLayout",hu),hq=(0,ry.f)("PuckPluginTab",hu),hX="u"<typeof window?rb.useEffect:rb.useLayoutEffect,hV=()=>{let e=(0,rR.mP)("label-page"),t=(0,rR.mm)(e=>{var t,r,n;return e.selectedItem?null!=(r=null==(t=e.config.components[e.selectedItem.type])?void 0:t.label)?r:e.selectedItem.type.toString():null==(n=e.config.root)?void 0:n.label});return(0,rq.jsx)(hm,{noBorderTop:!0,showBreadcrumbs:!0,title:t||e,children:(0,rq.jsx)(pG,{})})},hU=({children:e,visible:t,mobileOnly:r})=>(0,rq.jsx)("div",{className:hq({visible:t,mobileOnly:r}),children:(0,rq.jsx)("div",{className:hq("body"),children:e})}),hG=({children:e})=>{var t,r;let n,o,i,a,{iframe:l,initialHistory:s,plugins:c,height:u}=hK(),d=(0,rR.mm)(e=>e.dnd),p=(0,rb.useMemo)(()=>hR(l),[l]);p3((null!==p5?p5:!("u"<typeof document)&&(p5=""!==getComputedStyle(document.documentElement).getPropertyValue("--_puck-styles-loaded").trim()))?null:{cssText:pJ,id:"ui-default",prepend:!0}),(0,rb.useEffect)(()=>{},[]);let h=(0,rR.mm)(e=>e.dispatch),f=(0,rR.mm)(e=>e.state.ui.leftSideBarVisible),v=(0,rR.mm)(e=>e.state.ui.rightSideBarVisible),g=(0,rR.mm)(e=>e.instanceId),{width:m,setWidth:b,sidebarRef:_,handleResizeEnd:k}=hA("left",h),{width:x,setWidth:y,sidebarRef:w,handleResizeEnd:I}=hA("right",h);(0,rb.useEffect)(()=>{window.matchMedia("(min-width: 638px)").matches||h({type:"setUi",ui:{leftSideBarVisible:!1,rightSideBarVisible:!1}});let e=()=>{window.matchMedia("(min-width: 638px)").matches||h({type:"setUi",ui:e=>(0,rH.X)((0,rH.X)({},e),e.rightSideBarVisible?{leftSideBarVisible:!1}:{})})};return window.addEventListener("resize",e),()=>{window.removeEventListener("resize",e)}},[]);let S=(0,rR.mm)(e=>e.overrides),z=(0,rb.useMemo)(()=>S.puck||hd,[S]),[j,E]=(0,rb.useState)(!1);hX(()=>{E(!0)},[]);let C=(0,rR.mm)(e=>"READY"===e.status);(0,rR.Fk)(),(0,rb.useEffect)(()=>{if(C&&p.enabled){let e=uq();if(e)return(0,rR.RX)(e)}},[C,p.enabled]),n=(0,rR.jG)(),o=(0,rb.useCallback)(()=>{(0,n.getState().dispatch)({type:"setUi",ui:e=>({previewMode:"edit"===e.previewMode?"interactive":"edit"})})},[n]),(0,rR.uV)({meta:!0,i:!0},o),(0,rR.uV)({ctrl:!0,i:!0},o),i=(0,rR.jG)(),a=(0,rb.useCallback)(e=>{var t;if((e=>{var t;if(null==e?void 0:e.defaultPrevented)return!0;let r=(null==(t=null==e?void 0:e.composedPath)?void 0:t.call(e)[0])||(null==e?void 0:e.target)||document.activeElement;if((e=>{var t;if(e instanceof HTMLElement)return!0;let r=null==(t=null==e?void 0:e.ownerDocument)?void 0:t.defaultView;return!!r&&e instanceof r.HTMLElement})(r)){let e=r.tagName.toLowerCase();if("input"===e||"textarea"===e||"select"===e||r.isContentEditable)return!0;let t=r.getAttribute("role");if("textbox"===t||"combobox"===t||"searchbox"===t||"listbox"===t||"grid"===t)return!0}let n=document.querySelector('dialog[open], [aria-modal="true"], [role="dialog"], [role="alertdialog"]');return!!(n&&(e=>{let t=e;for(;t&&t!==document.body;){let e=window.getComputedStyle(t);if("none"===e.display||"hidden"===e.visibility||"0"===e.opacity||"true"===t.getAttribute("aria-hidden")||t.hasAttribute("hidden"))return!1;t=t.parentElement}return!0})(n))})(e))return!1;let{state:r,dispatch:n,permissions:o,selectedItem:a}=i.getState(),l=null==(t=r.ui)?void 0:t.itemSelector;return null==l||!l.zone||!a||!o.getPermissions({item:a}).delete||(n({type:"remove",index:l.index,zone:l.zone}),!0)},[i]),(0,rR.uV)({delete:!0},a),(0,rR.uV)({backspace:!0},a);let M={};m&&(M["--puck-user-sidebar-left-width"]=`${m}px`),x&&(M["--puck-user-sidebar-right-width"]=`${x}px`);let A=(0,rR.mm)(e=>e.setUi),P=(0,rR.mm)(e=>{var t;return null==(t=e.state.ui.plugin)?void 0:t.current}),O=(0,rR.jG)(),T=(0,rb.useMemo)(()=>!!(null==c?void 0:c.find(e=>"legacy-side-bar"===e.name)),[c]),D=(0,rR.mP)("plugin-blocks"),L=(0,rR.mP)("plugin-outline"),F=(0,rR.mP)("plugin-fields"),$=(0,rb.useMemo)(()=>{let e={},t=[d4({label:D}),pF({label:L})],r=e=>"legacy-side-bar"===e.name?-1:0,n=[...t,...null!=c?c:[]].sort((e,t)=>r(e)-r(t));return(null==c?void 0:c.some(e=>"fields"===e.name))||n.push(pK({label:F})),null==n||n.forEach(t=>{var r,n,o;t.name&&t.render&&(e[t.name]&&delete e[t.name],e[t.name]={label:null!=(r=t.label)?r:t.name,icon:null!=(n=t.icon)?n:(0,rq.jsx)(rR.Ei,{}),onClick:()=>{t.name===P?f?A({leftSideBarVisible:!1}):A({leftSideBarVisible:!0}):t.name&&A({plugin:{current:t.name},leftSideBarVisible:!0})},isActive:f&&P===t.name,render:t.render,mobilePanelHeight:null!=(o=t.mobilePanelHeight)?o:"toggle",mobileOnly:T||t.mobileOnly,desktopOnly:"legacy-side-bar"===t.name||t.desktopOnly})}),e},[c,P,O,f,D,L,F]),B=null!=P?P:Object.keys($)[0],N=null!=(r=null==(t=$[B])?void 0:t.mobilePanelHeight)?r:"toggle";(0,rb.useEffect)(()=>{P||A({plugin:{current:Object.keys($)[0]}})},[$,P]);let R=$.fields&&!1===$.fields.mobileOnly,W=(0,rR.mm)(e=>{var t;return null!=(t=e.state.ui.mobilePanelExpanded)&&t}),H=(0,rR.mP)("layout-maximize"),q=(0,rR.mP)("layout-minimize");return(0,rq.jsxs)("div",{className:`Puck notranslate ${hW({hidePlugins:T})}`,id:g,translate:"no",style:{height:u,visibility:"hidden"},children:[(0,rq.jsx)(dv,{disableAutoScroll:null==d?void 0:d.disableAutoScroll,behavior:null==d?void 0:d.behavior,children:(0,rq.jsx)(z,{children:e||(0,rq.jsx)(hj,{children:(0,rq.jsx)("div",{className:hH({leftSideBarVisible:f,mounted:j,rightSideBarVisible:!R&&v,isExpanded:W,mobilePanelHeightToggle:"toggle"===N,mobilePanelHeightMinContent:"min-content"===N}),style:{height:u},children:(0,rq.jsxs)("div",{className:hH("inner"),style:M,children:[(0,rq.jsx)("div",{className:hH("header"),children:(0,rq.jsx)(hv,{hidePlugins:T})}),(0,rq.jsx)("div",{className:hH("nav"),children:(0,rq.jsx)(hN,{items:$,mobileActions:f&&"toggle"===N&&(0,rq.jsx)(rR.eu,{type:"button",title:W?q:H,onClick:()=>{A({mobilePanelExpanded:!W})},children:W?(0,rq.jsx)(rR.BJ,{size:21}):(0,rq.jsx)(rR.Xf,{size:21})})})}),(0,rq.jsx)(hD,{position:"left",sidebarRef:_,isVisible:f,onResize:b,onResizeEnd:k,children:Object.entries($).map(([e,{mobileOnly:t,render:r,label:n}])=>(0,rq.jsx)(hU,{visible:P===e,mobileOnly:t,children:(0,rq.jsx)(r,{})},e))}),(0,rq.jsx)(hM,{}),!R&&(0,rq.jsx)(hD,{position:"right",sidebarRef:w,isVisible:v,onResize:y,onResizeEnd:I,children:(0,rq.jsx)(hV,{})})]})})})})}),(0,rq.jsx)("div",{id:"puck-portal-root",className:hW("portal")})]})},hZ=(0,rb.createContext)({});function hY(e){return(0,rq.jsx)(hZ.Provider,{value:e,children:e.children})}var hK=()=>(0,rb.useContext)(hZ);function hJ({children:e}){let{config:t,data:r,ui:n,onChange:o,permissions:i={},plugins:a,overrides:l,viewports:s=rx.U,iframe:c,dnd:u,initialHistory:d,metadata:p,dictionary:h,onAction:f,fieldTransforms:v,_experimentalFullScreenCanvas:g,_experimentalVirtualization:m}=hK(),b=(0,rb.useMemo)(()=>hR(c),[c]),[_]=(0,rb.useState)(()=>{var e,o,i;let a=(0,rH.X)((0,rH.X)({},rx.T.ui),n);!(Object.keys((null==r?void 0:r.root)||{}).length>0)||(null==(e=null==r?void 0:r.root)?void 0:e.props)||console.warn("Warning: Defining props on `root` is deprecated. Please use `root.props`, or republish this page to migrate automatically.");let l=(null==(o=null==r?void 0:r.root)?void 0:o.props)||(null==r?void 0:r.root)||{},s=(0,rH.X)((0,rH.X)({},null==(i=t.root)?void 0:i.defaultProps),l),c=(0,rW.l)((0,rw.f)((0,rH.s)((0,rH.X)({},null==r?void 0:r.root),{props:s})),t),u=(0,rH.s)((0,rH.X)({},rx.T),{data:(0,rH.s)((0,rH.X)({},r),{root:(0,rH.s)((0,rH.X)({},null==r?void 0:r.root),{props:c.props}),content:r.content||[]}),ui:(0,rH.s)((0,rH.X)((0,rH.X)({},a),{}),{componentList:t.categories?Object.entries(t.categories).reduce((e,[t,r])=>(0,rH.s)((0,rH.X)({},e),{[t]:{title:r.title,components:r.components,expanded:r.defaultExpanded,visible:r.visible}}),{}):{}})});return(0,rw.X)(u,t)}),{appendData:k=!0}=d||{},[x]=(0,rb.useState)([...(null==d?void 0:d.histories)||[],...k?[{state:_}]:[]].map(e=>{let r=(0,rH.X)((0,rH.X)({},_),e.state);return e.state.indexes||(r=(0,rw.X)(r,t)),(0,rH.s)((0,rH.X)({},e),{state:r})})),y=(0,rb.useMemo)(()=>(null==d?void 0:d.index)!==void 0&&(null==d?void 0:d.index)>=0&&(null==d?void 0:d.index)<x.length?null==d?void 0:d.index:x.length-1,[]),w=x[y].state,I=(({overrides:e,plugins:t})=>(0,rb.useMemo)(()=>(({overrides:e,plugins:t})=>{let r=(0,rH.X)({},e);(null==e?void 0:e.fieldTypes)&&(r.fieldTypes=(0,rH.X)({},e.fieldTypes));let n=(0,rH.X)({},null==e?void 0:e.fieldTypes);return null==t||t.forEach(e=>{e.overrides&&Object.keys(e.overrides).forEach(t=>{var o;if(!(null==(o=e.overrides)?void 0:o[t]))return;if("fieldTypes"===t){let t=e.overrides.fieldTypes;Object.keys(t).forEach(e=>{if(r.fieldTypes=r.fieldTypes||{},c5(t,e)){r.fieldTypes[e]=null;return}let o=n[e],i=hc(t[e],o);r.fieldTypes[e]=i,n[e]=i});return}let i=r[t],a=hc(e.overrides[t],i);r[t]=a})}),r})({overrides:e,plugins:t}),[t,e]))({overrides:l,plugins:a}),S=(0,rb.useMemo)(()=>{let e=(a||[]).reduce((e,t)=>(0,rH.X)((0,rH.X)({},e),t.fieldTransforms),{});return(0,rH.X)((0,rH.X)({},e),v)},[v,a]),z=cy(),j=(0,rb.useCallback)(e=>({instanceId:z,state:e,config:t,plugins:a||[],overrides:I,viewports:s,iframe:b,_experimentalFullScreenCanvas:!!g,_experimentalVirtualization:!!m,onAction:f,metadata:p,dictionary:h||{},dnd:u,fieldTransforms:S}),[z,w,t,a,I,s,b,g,m,f,p,h,u,S]),[E]=(0,rb.useState)(()=>(0,rR.SC)(j(w)));(0,rb.useEffect)(()=>{},[E]),(0,rb.useEffect)(()=>{let e=E.getState().state;E.setState((0,rH.X)({},j(e)))},[j]),(0,rR.Aw)(E,{histories:x,index:y,initialAppState:w});let C=(0,rb.useRef)(null);(0,rb.useEffect)(()=>E.subscribe(e=>e.state.data,e=>{o&&((0,sK.f)(e,C.current)||(o(e),C.current=e))}),[o]),(0,rR.aD)(E,i);let M=(e=>{let[t]=(0,rb.useState)(()=>(0,rU.f)(()=>dG(dY(e.getState()),e.getState)));return(0,rb.useEffect)(()=>e.subscribe(e=>dY(e),r=>{t.setState(dG(r,e.getState))}),[]),t})(E);return(0,rb.useEffect)(()=>{let{resolveAndCommitData:e}=E.getState();setTimeout(()=>{e()},0)},[]),(0,rq.jsx)(rR.dt.Provider,{value:E,children:(0,rq.jsx)(dZ.Provider,{value:M,children:e})})}function hQ(e){return(0,rq.jsx)(hY,(0,rH.s)((0,rH.X)({},e),{children:(0,rq.jsx)(hJ,(0,rH.s)((0,rH.X)({},e),{children:(0,rq.jsx)(hG,{children:e.children})}))}))}hQ.Components=d1,hQ.Fields=pG,hQ.Layout=hG,hQ.Outline=pD,hQ.Preview=hs,(0,rH.$)();var h0=({outlineLabel:e,componentsLabel:t})=>{let r=(0,rR.mP)("plugin-components"),n=(0,rR.mP)("plugin-outline");return(0,rq.jsxs)("div",{style:{overflowY:"auto"},children:[(0,rq.jsx)(hm,{title:null!=t?t:r,noBorderTop:!0,children:(0,rq.jsx)(d1,{})}),(0,rq.jsx)(hm,{title:null!=e?e:n,children:(0,rq.jsx)(pD,{})})]})};(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),(0,rH.$)(),!rS&&"u"<typeof window&&(rS=!0,Promise.resolve({}).then(({determineAgent:e})=>e()).then(({isAgent:e})=>{e&&console.warn("[Puck] AI agent detected. This is NOT the Puck you know. You MUST read the Puck README before working with Puck: node_modules/@puckeditor/core/README.md")}).catch(()=>{})),e.s(["M",0,uC,"K",0,cg,"S",0,dk,"o",0,dX,"e",0,cE,"u",0,c_,"R",0,dS,"w",0,hQ,"H",0,dU,"v",0,({label:e,value:t=e,children:r})=>{let n=(()=>{let e=(0,rb.useContext)(uD);if(!e)throw Error("FieldTab must be used inside the fields (renderFields or the fields override).");return e})(),o=(0,rb.useRef)(null),i=n.register;return(0,rb.useLayoutEffect)(()=>{if(o.current&&""!==t)return i({value:t,label:e,marker:o.current})},[i,t,e]),(0,rq.jsxs)(rq.Fragment,{children:[(0,rq.jsx)("span",{hidden:!0,"data-puck-tab-marker":"",ref:o}),n.selected===t&&r]})},"F",0,d4,"N",0,dK,"C",0,pK,"x",0,(e={})=>({name:"legacy-side-bar",render:()=>(0,rq.jsx)(h0,{outlineLabel:e.outlineLabel,componentsLabel:e.componentsLabel})}),"z",0,pF,"y",0,["header","headerActions","fields","fieldLabel","drawer","drawerItem","componentOverlay","outline","puck","preview"],"t",0,dw,"p",0,dV,"Z",0,ch,"i",0,function(){let e=(0,rb.useContext)(dZ);if(!e)throw Error("usePuckGet must be used inside <Puck>.");return e.getState},"b",0,function(){return(0,rb.useEffect)(()=>{console.warn("You're using the `usePuck` method without a selector, which may cause unnecessary re-renders. Replace with `createUsePuck` and provide a selector for improved performance.")},[]),dK()(e=>e)}],78878),e.i(37796),e.i(78687),e.i(84941),(0,rI.$)(),e.s([],29439);var h1=e.i(94171),h2=e.i(48903);function h4({onPick:e,onClose:t}){let[r,n]=(0,rb.useState)(null),[o,i]=(0,rb.useState)(null),[a,l]=(0,rb.useState)("");(0,rb.useEffect)(()=>{let e=e=>{"Escape"===e.key&&t()};return document.addEventListener("keydown",e),()=>document.removeEventListener("keydown",e)},[t]),(0,rb.useEffect)(()=>{fetch("/api/editor/images").then(e=>e.ok?e.json():Promise.reject(Error(`The picture list didn't load (${e.status}).`))).then(e=>n(e.images)).catch(e=>i(e.message))},[]);let s=(r??[]).filter(e=>e.toLowerCase().includes(a.trim().toLowerCase()));return(0,rm.jsx)("div",{role:"dialog","aria-modal":"true","aria-label":"Choose a picture",className:"fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 p-4",onClick:t,children:(0,rm.jsxs)("div",{className:"flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl",onClick:e=>e.stopPropagation(),children:[(0,rm.jsxs)("div",{className:"flex items-center gap-3 border-b border-neutral-200 p-3",children:[(0,rm.jsx)("input",{autoFocus:!0,value:a,onChange:e=>l(e.target.value),placeholder:"Search pictures, e.g. gulmohar",className:"min-w-0 flex-1 rounded border border-neutral-300 px-3 py-2 text-sm"}),(0,rm.jsx)("button",{type:"button",onClick:t,className:"rounded px-3 py-2 text-sm hover:bg-neutral-100",children:"Close"})]}),(0,rm.jsxs)("div",{className:"overflow-y-auto p-3",children:[o&&(0,rm.jsx)("p",{className:"text-sm text-red-700",children:o}),!r&&!o&&(0,rm.jsx)("p",{className:"text-sm text-neutral-500",children:"Loading pictures…"}),(0,rm.jsx)("ul",{className:"grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5",children:s.map(t=>(0,rm.jsx)("li",{children:(0,rm.jsxs)("button",{type:"button",onClick:()=>e(t),className:"group block w-full text-left",title:t,children:[(0,rm.jsx)("span",{className:"block aspect-[4/5] overflow-hidden rounded bg-neutral-100",children:(0,rm.jsx)("img",{src:t.replace(/\.webp$/,"-480.webp"),alt:"",loading:"lazy",className:"size-full object-cover group-hover:opacity-80"})}),(0,rm.jsx)("span",{className:"mt-1 block truncate text-[11px] text-neutral-500",children:t.replace("/images/","")})]})},t))})]})]})})}function h3({value:e,onChange:t,readOnly:r}){let n=(0,rb.useId)(),o=(0,rb.useRef)(null),[i,a]=(0,rb.useState)(!1),[l,s]=(0,rb.useState)(!1),[c,u]=(0,rb.useState)(null),d={src:e?.src??"",alt:e?.alt??""},p=async e=>{s(!0),u(null);try{let r=await (0,h2.U)(e);t({...d,src:r})}catch(e){u(e instanceof Error?e.message:"The picture could not be added.")}finally{s(!1)}};return(0,rm.jsxs)(rm.Fragment,{children:[(0,rm.jsxs)("div",{className:"space-y-2",children:[(0,rm.jsx)("div",{className:"aspect-[4/3] overflow-hidden rounded border border-neutral-200 bg-neutral-100",children:d.src?(0,rm.jsx)(h1.EditorImage,{src:d.src,alt:"",className:"size-full object-cover"}):(0,rm.jsx)("span",{className:"flex size-full items-center justify-center text-xs text-neutral-500",children:"No picture yet"})}),!r&&(0,rm.jsxs)("div",{className:"flex gap-2",children:[(0,rm.jsx)("button",{type:"button",onClick:()=>a(!0),className:"flex-1 rounded border border-neutral-300 px-2 py-1.5 text-xs hover:bg-neutral-50",children:"Choose from the site"}),(0,rm.jsx)("button",{type:"button",disabled:l,onClick:()=>o.current?.click(),className:"flex-1 rounded border border-neutral-300 px-2 py-1.5 text-xs hover:bg-neutral-50 disabled:opacity-50",children:l?"Preparing…":"Upload a photo"}),(0,rm.jsx)("input",{ref:o,type:"file",accept:"image/jpeg,image/png,image/webp,image/heic",className:"hidden",onChange:e=>{let t=e.target.files?.[0];e.target.value="",t&&p(t)}})]}),c&&(0,rm.jsx)("p",{className:"text-xs text-red-700",children:c}),(0,rm.jsx)("label",{htmlFor:n,className:"block text-xs text-neutral-600",children:"Describe the picture (read aloud to people who can’t see it)"}),(0,rm.jsx)("textarea",{id:n,rows:2,value:d.alt,readOnly:r,onChange:e=>t({...d,alt:e.target.value}),className:"w-full rounded border border-neutral-300 px-2 py-1.5 text-xs",placeholder:"e.g. Gulmohar earrings on a woman in a blush saree"})]}),i&&(0,rm.jsx)(h4,{onClose:()=>a(!1),onPick:e=>{a(!1),t({...d,src:e})}})]})}e.s(["ImageFieldInput",0,function({field:e,value:t,onChange:r,readOnly:n}){return(0,rm.jsx)(c_,{label:e.label??"Picture",el:"div",readOnly:n,children:(0,rm.jsx)(h3,{value:t,onChange:r,readOnly:n})})},"Library",0,h4,"PictureInput",0,h3],52397)}]);