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

    return Controller.extend("come.roche.rgs.v.sparepartreturns.aspire.zsparepartreturnsapp.controller.ObjectView", {
        formatter: formatter,
        onInit() {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("objectView").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            const id = oEvent.getParameter("arguments").ID;
            console.log("Detail page loaded for ID:", id);
            var aFilters = [
                new Filter("ID", FilterOperator.EQ, id)
            ];
            var oAppModel = this.getOwnerComponent().getModel("appModel");
            var oDataModel = this.getOwnerComponent().getModel(); // default OData v2
            oDataModel.read("/SparePartHeader", {
                filters: aFilters,
                urlParameters: {
                    "$expand": "spare_items"
                },
                success: function (oData) {
                    var spareItems = oData.results ? oData.results[0].spare_items.results : []
                    oAppModel.setProperty("/objectPartData", oData.results || []);
                    oAppModel.setProperty("/spareItemsData", spareItems || []);
                },
                error: function () {
                    MessageToast.show("Error fetching data");
                }
            });
        },

        onApprove: function () {
            MessageToast.show("Approved!");
            // TODO: call backend approve service

            //Nav to Main View
            const oRouter = this.getOwnerComponent().getRouter();
			oRouter.navTo("RouteMainView");
        },

        onReject: function () {
            MessageToast.show("Rejected!");
            // TODO: call backend reject service

            //Nav to Main View
            const oRouter = this.getOwnerComponent().getRouter();
			oRouter.navTo("RouteMainView");
        }
    });
});