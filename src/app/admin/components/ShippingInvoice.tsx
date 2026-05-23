import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  PDFViewer,
  Image,
} from "@react-pdf/renderer";
import QRCode from "qrcode";
// import PrydeLogo from "../../assests/logoPng.png";

// Styles
const styles = StyleSheet.create({
  page: {
    padding: 0, // Remove padding from the page itself
    fontSize: 10,
    fontFamily: "Helvetica",
    // Remove border from the page itself
  },
  pageContent: {
    border: "1px solid #000", // Apply border to the content wrapper
    flexGrow: 1, // Allow content to grow
    margin: 20,
  },
  headerSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderBottom: "1px solid #000",
  },
  deliveredByBlock: {
    width: "60%",
  },
  deliveredByText: {
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 2,
  },
  prydeLogo: {
    width: 100,
    height: 40,
  },
  prydeLogoBlock: {
    width: "40%",
    alignItems: "flex-end",
  },
  orderIdSection: {
    padding: 10,
    borderBottom: "1px solid #000",
    alignItems: "center",
  },
  orderIdBox: {
    border: "1px solid #000",
    padding: 5,
  },
  orderIdText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  detailsSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottom: "1px solid #000",
  },
  detailsBlock: {
    width: "48%",
  },
  detailsHeader: {
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 2,
  },
  qr: {
    width: 70,
    height: 70,
  },
  table: {
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableColHeader: {
    width: "33.33%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 5,
    fontWeight: "bold",
    textAlign: "center",
  },
  tableCol: {
    width: "33.33%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 5,
    textAlign: "center",
  },
  tableCell: {
    margin: "auto",
    marginTop: 5,
    fontSize: 9,
  },
});

interface Props {
  orderId: string;
  sender: { name: string; address: string; phone: string };
  receiver: { name: string; address: string; phone: string };
  packageType: string;
  packageContent: string;
  orderValue: number;
  weight: string;
  amount: string;
}

const ShippingLabelPDF: React.FC<Props> = (props) => {
  const [senderQR, setSenderQR] = React.useState<string | null>(null);
  const [receiverQR, setReceiverQR] = React.useState<string | null>(null);

  React.useEffect(() => {
    const generateQR = async () => {
      setSenderQR(
        await QRCode.toDataURL(
          `${props.sender.name}, ${props.sender.address}, ${props.sender.phone}`,
        ),
      );
      setReceiverQR(
        await QRCode.toDataURL(
          `${props.receiver.name}, ${props.receiver.address}, ${props.receiver.phone}`,
        ),
      );
    };
    generateQR();
  }, [props]);

  if (!senderQR || !receiverQR) return <p>Generating QR Codes...</p>;

  return (
    <PDFViewer width="100%" height={600}>
      <Document>
        <Page size="A4" style={styles.page}>
          <View style={styles.pageContent}>
            {" "}
            {/* Wrap content with pageContent style */}
            {/* Header Section */}
            <View style={styles.headerSection}>
              <View style={styles.deliveredByBlock}>
                <Text style={styles.deliveredByText}>Delivered By:</Text>
                <Text>PRYDE DELIVERY</Text>
                <Text>F2L Logistics Pvt Ltd</Text>
                <Text>Chromepet, New colony,</Text>
                <Text>Chennai - 600 044.</Text>
                <Text>Phone No: 7904451578</Text>
              </View>
              <View style={styles.prydeLogoBlock}>
                <Image style={styles.prydeLogo} src="/logoPng.png" />
              </View>
            </View>
            {/* Order ID Section */}
            <View style={styles.orderIdSection}>
              <View style={styles.orderIdBox}>
                <Text style={styles.orderIdText}>
                  Order Id: {props.orderId}
                </Text>
              </View>
            </View>
            {/* Sender Details Section */}
            <View style={styles.detailsSection}>
              <View style={styles.detailsBlock}>
                <Text style={styles.detailsHeader}>Sender Details:</Text>
                <Text>{props.sender.name}</Text>
                <Text>{props.sender.address}</Text>
                <Text>Phone No: {props.sender.phone}</Text>
              </View>
              <Image style={styles.qr} src={senderQR} />
            </View>
            {/* Receiver Details Section */}
            <View style={styles.detailsSection}>
              <Image style={styles.qr} src={receiverQR} />
              <View style={[styles.detailsBlock, { alignItems: "flex-end" }]}>
                <Text style={styles.detailsHeader}>Receiver Details:</Text>
                <Text>{props.receiver.name}</Text>
                <Text style={{ textAlign: "right" }}>
                  {props.receiver.address}
                </Text>
                <Text>Phone No: {props.receiver.phone}</Text>
              </View>
            </View>
            {/* Package Info Table */}
            <View style={styles.table}>
              <View style={styles.tableRow}>
                <Text style={styles.tableColHeader}>Package Type</Text>
                <Text style={styles.tableColHeader}>Package Content</Text>
                <Text style={styles.tableColHeader}>Order Value</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableCol}>{props.packageType}</Text>
                <Text style={styles.tableCol}>{props.packageContent}</Text>
                <Text style={styles.tableCol}>{props.orderValue}</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableColHeader}>Dimensions</Text>
                <Text style={styles.tableColHeader}>Weight</Text>
                <Text style={styles.tableColHeader}>Amount</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableCol}>--</Text>
                <Text style={styles.tableCol}>{props.weight}</Text>
                <Text style={styles.tableCol}>{props.amount}</Text>
              </View>
            </View>
          </View>
        </Page>
      </Document>
    </PDFViewer>
  );
};

export default ShippingLabelPDF;
