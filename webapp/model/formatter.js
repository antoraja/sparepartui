sap.ui.define([], function () {
    "use strict";

    return {
        headerStatusState: function (sStatus) {
            switch (sStatus) {
                case "Approved":
                    return "Success";   // green
                case "Inprogress":
                    return "Warning";   // yellow
                case "Rejected":
                    return "Error";     // red
                default:
                    return "None";      // grey
            }
        }
    };
});
