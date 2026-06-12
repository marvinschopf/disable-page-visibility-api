/**
 * Disable Page Visibility API
 * Copyright (C) 2021 Marvin Schopf
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 *
 * @format
 */

// uBlock Origin scriplet version
/// disable-page-visibility-api.js
(function () {
  window.addEventListener(
    "visibilitychange",
    function (event) {
      event.stopImmediatePropagation();
    },
    true,
  );

  window.addEventListener(
    "webkitvisibilitychange",
    function (event) {
      event.stopImmediatePropagation();
    },
    true,
  );

  window.addEventListener(
    "blur",
    function (event) {
      event.stopImmediatePropagation();
    },
    true,
  );
})();
