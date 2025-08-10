sap.ui.define(['sap/ui/core/mvc/ControllerExtension', 
	'sap/ushell/Container'
], function (ControllerExtension, Container) {
	'use strict';

	return ControllerExtension.extend('fc.fcreleasecreditblockui.ext.controller.OverView', {
		// this section allows to extend lifecycle hooks or hooks provided by Fiori elements
		override: {
			/**
             * Called when a controller is instantiated and its View controls (if available) are already created.
             * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
             * @memberOf fc.fcreleasecreditblockui.ext.controller.OverView
             */
			onInit: async function () {
				console.log("Test :-")

				
				
			},

			routing: {				

				onAfterBinding: async function (oBindingContext) {
				}
			}
			
		}
	});
});
