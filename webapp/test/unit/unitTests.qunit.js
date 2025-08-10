/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"come/roche/rgs/v/sparepartreturns/aspire/zsparepartreturnsapp/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
