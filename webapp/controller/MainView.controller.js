sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "come/roche/rgs/v/sparepartreturns/aspire/zsparepartreturnsapp/model/formatter",
    "sap/m/Dialog",
    "sap/m/Input",
    "sap/m/Button",
    "sap/m/HBox",
    "sap/m/Label",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], (Controller, formatter, Dialog, Input, Button, HBox, Label, Filter, FilterOperator, MessageToast) => {
    "use strict";

    return Controller.extend("come.roche.rgs.v.sparepartreturns.aspire.zsparepartreturnsapp.controller.MainView", {
        formatter: formatter,
        onInit() {
            
            // var oAppModel = this.getOwnerComponent().getModel("appModel");
            // var oDataModel = this.getOwnerComponent().getModel(); // default OData v2

            // // Open dialog immediately when page loads
            // this._openTrackingDialog(oAppModel, oDataModel);
        },

        // _openTrackingDialog: function (oAppModel, oDataModel) {
        //     var oDialog;

        //     var oInput = new Input({ placeholder: "Enter Air Waybill No.", width: "200px" });

        //     var oScanBtn = new Button({
        //         text: "Scan",
        //         press: function () {
        //             var sTrackingNo = oInput.getValue().trim();
        //             if (!sTrackingNo) {
        //                 MessageToast.show("Please enter a Air Waybill No.");
        //                 return;
        //             }

        //             // Call OData service only here
        //             var aFilters = [
        //                 new Filter("TrackingNumber", FilterOperator.EQ, sTrackingNo)
        //             ];

        //             oDataModel.read("/SparePartHeader", {
        //                 filters: aFilters,
        //                 success: function (oData) {
        //                     oAppModel.setProperty("/sparePartData", oData.results || []);
        //                     MessageToast.show("Data loaded successfully");
        //                     oDialog.close(); // close after success
        //                 },
        //                 error: function () {
        //                     MessageToast.show("Error fetching data");
        //                 }
        //             });
        //         }
        //     });

        //     var oHBox = new HBox({
        //         alignItems: "Center",
        //         items: [
        //             new Label({ text: "Air Waybill No.", width: "100px" }),
        //             oInput,
        //             oScanBtn
        //         ],
        //         spacing: 10
        //     });

        //     var oVBox = new sap.m.VBox({
        //         alignItems: "Center",     // horizontal center
        //         justifyContent: "Center", // vertical center
        //         height: "100%",
        //         width: "100%",
        //         items: [oHBox] // your input + button
        //     });

        //     oDialog = new Dialog({
                
        //         contentWidth: "400px",
        //         contentHeight: "150px",
        //         content: [oVBox],
        //         afterClose: function () {
        //             oDialog.destroy();
        //         }
        //     });

        //     oDialog.open();
        // },

        onRowPress: function(oEvent) {
            const oItem = oEvent.getParameter("listItem"); // ColumnListItem clicked
            const oCtx = oItem.getBindingContext("appModel"); // binding context for that row

            const id = oCtx.getProperty("ID"); // retrieve ID from the row data
            console.log("Selected ID:", id);
            const oRouter = this.getOwnerComponent().getRouter();
			oRouter.navTo("objectView", {
				ID: id
			});
        },

        onSearch: function () {
            var oFilterBar = this.getView().byId("filterbar");
            var oAppModel = this.getOwnerComponent().getModel("appModel");
            var oDataModel = this.getOwnerComponent().getModel();
        
            // Get the FilterGroupItem for "TrackingNumber"
            var oFilterGroupItem = oFilterBar.getFilterGroupItems().find(function (oItem) {
                return oItem.getName() === "TrackingNumber";
            });
        
            var sTrackingNo = "";
            if (oFilterGroupItem) {
                sTrackingNo = oFilterGroupItem.getControl().getValue();
            }
        
            if (!sTrackingNo) {
                sap.m.MessageToast.show("Please enter Air Waybill No.");
                return;
            }
        
            // Build the OData filter
            var aFilters = [
                new sap.ui.model.Filter("TrackingNumber", sap.ui.model.FilterOperator.EQ, sTrackingNo)
            ];
        
            // Call the backend
            oDataModel.read("/SparePartHeader", {
                filters: aFilters,
                success: function (oData) {
                    oAppModel.setProperty("/sparePartData", oData.results || []);
                    sap.m.MessageToast.show("Data loaded successfully");
                },
                error: function () {
                    sap.m.MessageToast.show("Error fetching data");
                }
            });
        }
        
        
    });
});